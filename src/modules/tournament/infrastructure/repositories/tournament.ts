import { Database, Q } from '@nozbe/watermelondb';
import {
  MatchModel,
  TournamentModel,
} from '../../../../shared/infrastructure/database/models';
import { ITournamentRepository } from '../../domain';
import { Match, Tournament } from '../../domain/models';

export class TournamentRepository implements ITournamentRepository {
  constructor(private database: Database) {}

  // Tournament CRUD
  async save(tournament: Tournament): Promise<void> {
    await this.database.write(async () => {
      await this.database
        .get<TournamentModel>('tournaments')
        .create((record) => {
          record._raw.id = tournament.id;
          this.assignTournamentToRecord(record, tournament);
        });
    });
  }

  async findById(id: string): Promise<Tournament | null> {
    try {
      const record = await this.database
        .get<TournamentModel>('tournaments')
        .find(id);
      return this.mapTournamentToEntity(record);
    } catch {
      return null;
    }
  }

  async findAll(): Promise<Tournament[]> {
    const records = await this.database
      .get<TournamentModel>('tournaments')
      .query(Q.sortBy('created_at', Q.desc))
      .fetch();

    return records.map((record) => this.mapTournamentToEntity(record));
  }

  async findByStatus(status: string): Promise<Tournament[]> {
    const records = await this.database
      .get<TournamentModel>('tournaments')
      .query(Q.where('status', status), Q.sortBy('created_at', Q.desc))
      .fetch();

    return records.map((record) => this.mapTournamentToEntity(record));
  }

  async update(tournament: Tournament): Promise<void> {
    await this.database.write(async () => {
      const record = await this.database
        .get<TournamentModel>('tournaments')
        .find(tournament.id);
      await record.update((r) => this.assignTournamentToRecord(r, tournament));
    });
  }

  async delete(id: string): Promise<void> {
    await this.database.write(async () => {
      const tournament = await this.database
        .get<TournamentModel>('tournaments')
        .find(id);
      const matches = await this.database
        .get<MatchModel>('matches')
        .query(Q.where('tournament_id', id))
        .fetch();

      await this.database.batch(
        tournament.prepareMarkAsDeleted(),
        ...matches.map((m) => m.prepareMarkAsDeleted()),
      );
    });
  }

  // Match operations
  async saveMatches(matches: Match[]): Promise<void> {
    await this.database.write(async () => {
      const batch = matches.map((match) =>
        this.database.get<MatchModel>('matches').prepareCreate((record) => {
          record._raw.id = match.id;
          this.assignMatchToRecord(record, match);
        }),
      );
      await this.database.batch(...batch);
    });
  }

  async findMatchById(id: string): Promise<Match | null> {
    try {
      const record = await this.database.get<MatchModel>('matches').find(id);
      return this.mapMatchToEntity(record);
    } catch {
      return null;
    }
  }

  async findMatchesByTournamentId(tournamentId: string): Promise<Match[]> {
    const records = await this.database
      .get<MatchModel>('matches')
      .query(Q.where('tournament_id', tournamentId), Q.sortBy('round', Q.asc))
      .fetch();

    return records.map((record) => this.mapMatchToEntity(record));
  }

  async findMatchesByRound(
    tournamentId: string,
    round: number,
  ): Promise<Match[]> {
    const records = await this.database
      .get<MatchModel>('matches')
      .query(
        Q.where('tournament_id', tournamentId),
        Q.where('round', round),
        Q.sortBy('scheduled_date', Q.asc),
      )
      .fetch();

    return records.map((record) => this.mapMatchToEntity(record));
  }

  async updateMatch(match: Match): Promise<void> {
    await this.database.write(async () => {
      const record = await this.database
        .get<MatchModel>('matches')
        .find(match.id);
      await record.update((r) => this.assignMatchToRecord(r, match));
    });
  }

  // Cross-module queries (for Player module)
  async findMatchesByPlayerId(playerId: string): Promise<Match[]> {
    const records = await this.database
      .get<MatchModel>('matches')
      .query(
        Q.or(
          Q.where('home_participant_id', playerId),
          Q.where('away_participant_id', playerId),
        ),
        Q.sortBy('played_date', Q.desc),
      )
      .fetch();

    return records.map((record) => this.mapMatchToEntity(record));
  }

  async findMatchesBetweenPlayers(
    player1Id: string,
    player2Id: string,
  ): Promise<Match[]> {
    const records = await this.database
      .get<MatchModel>('matches')
      .query(
        Q.or(
          Q.and(
            Q.where('home_participant_id', player1Id),
            Q.where('away_participant_id', player2Id),
          ),
          Q.and(
            Q.where('home_participant_id', player2Id),
            Q.where('away_participant_id', player1Id),
          ),
        ),
        Q.sortBy('played_date', Q.desc),
      )
      .fetch();

    return records.map((record) => this.mapMatchToEntity(record));
  }

  // Tournament participation queries
  async findTournamentsByPlayerId(playerId: string): Promise<Tournament[]> {
    const records = await this.database
      .get<TournamentModel>('tournaments')
      .query()
      .fetch();

    // Filter tournaments where player is a participant
    const participatingTournaments = records.filter((record) => {
      const participantIds = record.participantIds || [];
      return participantIds.includes(playerId);
    });

    return participatingTournaments.map((record) =>
      this.mapTournamentToEntity(record),
    );
  }

  // Helper methods
  private assignTournamentToRecord(
    record: TournamentModel,
    tournament: Tournament,
  ): void {
    record.name = tournament.name;
    record.description = tournament.description;
    record.type = tournament.type;
    record.status = tournament.status;
    record.participantIds = tournament.participantIds;
    record.settings = tournament.settings;
  }

  private mapTournamentToEntity(record: TournamentModel): Tournament {
    return {
      id: record.id,
      name: record.name,
      description: record.description,
      type: record.type as any,
      status: record.status as any,
      participantIds: record.participantIds,
      settings: record.settings,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  private assignMatchToRecord(record: MatchModel, match: Match): void {
    record.tournamentId = match.tournamentId;
    record.round = match.round;
    record.homeParticipantId = match.homeParticipantId;
    record.awayParticipantId = match.awayParticipantId;
    record.homeScore = match.homeScore;
    record.awayScore = match.awayScore;
    record.scheduledDate = match.scheduledDate;
    record.playedDate = match.playedDate;
    record.status = match.status;
    record.isOvertime = match.isOvertime;
    record.homePenalties = match.homePenalties;
    record.awayPenalties = match.awayPenalties;
  }

  private mapMatchToEntity(record: MatchModel): Match {
    return {
      id: record.id,
      tournamentId: record.tournamentId,
      round: record.round,
      homeParticipantId: record.homeParticipantId,
      awayParticipantId: record.awayParticipantId,
      homeScore: record.homeScore,
      awayScore: record.awayScore,
      scheduledDate: record.scheduledDate,
      playedDate: record.playedDate,
      status: record.status as any,
      isOvertime: record.isOvertime,
      homePenalties: record.homePenalties,
      awayPenalties: record.awayPenalties,
    };
  }
}

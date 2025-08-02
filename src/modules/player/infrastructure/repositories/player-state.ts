import { Database, Q } from '@nozbe/watermelondb';
import { PlayerStatsModel } from '../../../../shared/infrastructure/database/models';
import { IPlayerStatsRepository } from '../../domain';
import { PlayerStats } from '../../domain/models';

export class PlayerStatsRepository implements IPlayerStatsRepository {
  constructor(private database: Database) {}

  async save(stats: PlayerStats): Promise<void> {
    await this.database.write(async () => {
      await this.database.get<PlayerStatsModel>('player_stats').create(record => {
        record._raw.id = this.generateId(stats.playerId);
        this.assignToRecord(record, stats);
      });
    });
  }

  async findByPlayerId(playerId: string): Promise<PlayerStats | null> {
    try {
      const id = this.generateId(playerId);
      const record = await this.database.get<PlayerStatsModel>('player_stats').find(id);
      return this.mapToEntity(record);
    } catch {
      return null;
    }
  }

  async findByPlayerIds(playerIds: string[]): Promise<PlayerStats[]> {
    if (playerIds.length === 0) return [];
    
    const ids = playerIds.map(id => this.generateId(id));
    const records = await this.database.get<PlayerStatsModel>('player_stats')
      .query(Q.where('id', Q.oneOf(ids)))
      .fetch();
    
    return records.map(record => this.mapToEntity(record));
  }

  async update(stats: PlayerStats): Promise<void> {
    await this.database.write(async () => {
      const id = this.generateId(stats.playerId);
      try {
        const record = await this.database.get<PlayerStatsModel>('player_stats').find(id);
        await record.update(r => this.assignToRecord(r, stats));
      } catch {
        // If not found, create new
        await this.save(stats);
      }
    });
  }

  async getTopPlayers(limit: number, sortBy: keyof PlayerStats): Promise<PlayerStats[]> {
    // Map domain field names to database column names
    const columnMap: Record<string, string> = {
      totalMatches: 'matches_played',
      wins: 'matches_won',
      goalsScored: 'goals_for',
      goalsConceded: 'goals_against',
      winRate: 'matches_won', // Will calculate after fetch
      tournamentsWon: 'tournaments_won',
    };

    const column = columnMap[sortBy] || 'matches_played';
    
    const records = await this.database.get<PlayerStatsModel>('player_stats')
      .query(
        Q.where('tournament_id', 'global'),
        Q.sortBy(column, Q.desc),
        Q.take(limit)
      )
      .fetch();
    
    const stats = records.map(record => this.mapToEntity(record));
    
    // If sorting by calculated fields, sort in memory
    if (sortBy === 'winRate' || sortBy === 'averageGoalsPerMatch') {
      stats.sort((a, b) => (b[sortBy] as number) - (a[sortBy] as number));
    }
    
    return stats.slice(0, limit);
  }

  // Helper methods
  private generateId(playerId: string, tournamentId: string = 'global'): string {
    return `${playerId}_${tournamentId}`;
  }

  private assignToRecord(record: PlayerStatsModel, stats: PlayerStats): void {
    record.playerId = stats.playerId;
    record.tournamentId = 'global';
    record.matchesPlayed = stats.totalMatches;
    record.matchesWon = stats.wins;
    record.matchesDrawn = stats.draws;
    record.matchesLost = stats.losses;
    record.goalsFor = stats.goalsScored;
    record.goalsAgainst = stats.goalsConceded;
    record.points = stats.wins * 3 + stats.draws;
    record.tournamentsWon = stats.tournamentsWon;
    record.cleanSheets = stats.cleanSheets;
    record.biggestWin = JSON.stringify(stats.biggestWin)
    record.currentStreak = JSON.stringify(stats.currentStreak);
  }

  private mapToEntity(record: PlayerStatsModel): PlayerStats {
    const winRate = record.matchesPlayed > 0 
      ? (record.matchesWon / record.matchesPlayed) * 100 
      : 0;
    
    const averageGoalsPerMatch = record.matchesPlayed > 0
      ? record.goalsFor / record.matchesPlayed
      : 0;
    
    return {
      playerId: record.playerId,
      totalMatches: record.matchesPlayed,
      wins: record.matchesWon,
      draws: record.matchesDrawn,
      losses: record.matchesLost,
      goalsScored: record.goalsFor,
      goalsConceded: record.goalsAgainst,
      tournamentsWon: record.tournamentsWon || 0,
      tournamentsParticipated: 0, // Will be calculated from tournament records
      winRate,
      averageGoalsPerMatch,
      cleanSheets: record.cleanSheets || 0,
      biggestWin: record.biggestWin ? JSON.parse(record.biggestWin) : null,
      currentStreak: record.currentStreak ? JSON.parse(record.currentStreak) : { type: 'unbeaten', count: 0 },
    };
  }
}

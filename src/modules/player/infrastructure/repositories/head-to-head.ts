import { HeadToHeadModel } from '@/src/shared/infrastructure/database/models';
import { Database, Q } from '@nozbe/watermelondb';
import { IHeadToHeadRepository } from '../../domain';
import { HeadToHead } from '../../domain/models';

export class HeadToHeadRepository implements IHeadToHeadRepository {
  constructor(private database: Database) {}

  async save(h2h: HeadToHead): Promise<void> {
    await this.database.write(async () => {
      await this.database
        .get<HeadToHeadModel>('head_to_head')
        .create((record) => {
          record._raw.id = h2h.id;
          this.assignToRecord(record, h2h);
        });
    });
  }

  async findById(id: string): Promise<HeadToHead | null> {
    try {
      const record = await this.database
        .get<HeadToHeadModel>('head_to_head')
        .find(id);
      return this.mapToEntity(record);
    } catch {
      return null;
    }
  }

  async findByPlayerIds(
    player1Id: string,
    player2Id: string,
  ): Promise<HeadToHead | null> {
    const id = [player1Id, player2Id].sort().join('_');
    return this.findById(id);
  }

  async update(h2h: HeadToHead): Promise<void> {
    await this.database.write(async () => {
      try {
        const record = await this.database
          .get<HeadToHeadModel>('head_to_head')
          .find(h2h.id);
        await record.update((r) => this.assignToRecord(r, h2h));
      } catch {
        // If not found, create new
        await this.save(h2h);
      }
    });
  }

  async findAllByPlayerId(playerId: string): Promise<HeadToHead[]> {
    const records = await this.database
      .get<HeadToHeadModel>('head_to_head')
      .query(
        Q.or(Q.where('player1_id', playerId), Q.where('player2_id', playerId)),
      )
      .fetch();

    return records.map((record) => this.mapToEntity(record));
  }

  private assignToRecord(record: HeadToHeadModel, h2h: HeadToHead): void {
    record.player1Id = h2h.player1Id;
    record.player2Id = h2h.player2Id;
    record.totalMatches = h2h.totalMatches;
    record.player1Wins = h2h.player1Wins;
    record.player2Wins = h2h.player2Wins;
    record.draws = h2h.draws;
    record.player1Goals = h2h.player1Goals;
    record.player2Goals = h2h.player2Goals;
    record.lastMatchDate = h2h.lastMatchDate;
    record.lastMatchScore = h2h.lastMatchScore;
    record.lastMatchWinnerId = h2h.lastMatchWinnerId;
  }

  private mapToEntity(record: HeadToHeadModel): HeadToHead {
    return {
      id: record.id,
      player1Id: record.player1Id,
      player2Id: record.player2Id,
      totalMatches: record.totalMatches,
      player1Wins: record.player1Wins,
      player2Wins: record.player2Wins,
      draws: record.draws,
      player1Goals: record.player1Goals,
      player2Goals: record.player2Goals,
      lastMatchDate: record.lastMatchDate,
      lastMatchScore: record.lastMatchScore,
      lastMatchWinnerId: record.lastMatchWinnerId,
    };
  }
}

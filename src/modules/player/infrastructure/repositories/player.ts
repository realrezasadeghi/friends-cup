import { Database, Q } from '@nozbe/watermelondb';
import { PlayerModel } from '../../../../shared/infrastructure/database/models';
import { IPlayerRepository } from '../../domain';
import { Player } from '../../domain/models';

export class PlayerRepository implements IPlayerRepository {
  constructor(private database: Database) {}

  async save(player: Player): Promise<void> {
    await this.database.write(async () => {
      await this.database.get<PlayerModel>('players').create((record) => {
        record._raw.id = player.id;
        this.assignToRecord(record, player);
      });
    });
  }

  async findById(id: string): Promise<Player | null> {
    try {
      const record = await this.database.get<PlayerModel>('players').find(id);
      if (record.isDeleted) return null;
      return this.mapToEntity(record);
    } catch {
      return null;
    }
  }

  async findAll(): Promise<Player[]> {
    const records = await this.database
      .get<PlayerModel>('players')
      .query(Q.where('is_deleted', false), Q.sortBy('created_at', Q.desc))
      .fetch();

    return records.map((record) => this.mapToEntity(record));
  }

  async findActive(): Promise<Player[]> {
    const records = await this.database
      .get<PlayerModel>('players')
      .query(Q.where('is_deleted', false), Q.sortBy('name', Q.asc))
      .fetch();

    return records.map((record) => this.mapToEntity(record));
  }

  async update(player: Player): Promise<void> {
    await this.database.write(async () => {
      const record = await this.database
        .get<PlayerModel>('players')
        .find(player.id);
      await record.update((r) => this.assignToRecord(r, player));
    });
  }

  async delete(id: string): Promise<void> {
    await this.database.write(async () => {
      const record = await this.database.get<PlayerModel>('players').find(id);
      await record.markAsDeleted();

      // Also delete related stats and head-to-head records
      const stats = await this.database
        .get('player_stats')
        .query(Q.where('player_id', id))
        .fetch();

      const h2hRecords = await this.database
        .get('head_to_head')
        .query(Q.or(Q.where('player1_id', id), Q.where('player2_id', id)))
        .fetch();

      await this.database.batch(
        ...stats.map((s) => s.prepareMarkAsDeleted()),
        ...h2hRecords.map((h) => h.prepareMarkAsDeleted()),
      );
    });
  }

  async softDelete(id: string): Promise<void> {
    await this.database.write(async () => {
      const record = await this.database.get<PlayerModel>('players').find(id);
      await record.update((r) => {
        r.isDeleted = true;
      });
    });
  }

  async search(query: string): Promise<Player[]> {
    const lowerQuery = query.toLowerCase();
    const records = await this.database
      .get<PlayerModel>('players')
      .query(
        Q.where('is_deleted', false),
        Q.or(
          Q.where('name', Q.like(`%${lowerQuery}%`)),
          Q.where('nickname', Q.like(`%${lowerQuery}%`)),
          Q.where('email', Q.like(`%${lowerQuery}%`)),
        ),
      )
      .fetch();

    return records.map((record) => this.mapToEntity(record));
  }

  async findByEmail(email: string): Promise<Player | null> {
    const records = await this.database
      .get<PlayerModel>('players')
      .query(
        Q.where('email', email.toLowerCase()),
        Q.where('is_deleted', false),
      )
      .fetch();

    if (records.length === 0) return null;
    return this.mapToEntity(records[0]);
  }

  async findByIds(ids: string[]): Promise<Player[]> {
    if (ids.length === 0) return [];

    const records = await this.database
      .get<PlayerModel>('players')
      .query(Q.where('is_deleted', false), Q.where('id', Q.oneOf(ids)))
      .fetch();

    return records.map((record) => this.mapToEntity(record));
  }

  // Helper methods
  private assignToRecord(record: PlayerModel, player: Player): void {
    record.name = player.name;
    record.nickname = player.nickname;
    record.avatarColor = player.avatarColor;
    record.email = player.email;
    record.phoneNumber = player.phoneNumber;
    record.isDeleted = !player.isActive;
  }

  private mapToEntity(record: PlayerModel): Player {
    return {
      id: record.id,
      name: record.name,
      nickname: record.nickname,
      avatarColor: record.avatarColor,
      email: record.email,
      phoneNumber: record.phoneNumber,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      isActive: !record.isDeleted,
      isDeleted: record.isDeleted,
    };
  }
}

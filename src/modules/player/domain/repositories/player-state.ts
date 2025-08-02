import { PlayerStats } from "../models";

export interface IPlayerStatsRepository {
  save(stats: PlayerStats): Promise<void>;
  findByPlayerId(playerId: string): Promise<PlayerStats | null>;
  findByPlayerIds(playerIds: string[]): Promise<PlayerStats[]>;
  update(stats: PlayerStats): Promise<void>;
  getTopPlayers(limit: number, sortBy: keyof PlayerStats): Promise<PlayerStats[]>;
}
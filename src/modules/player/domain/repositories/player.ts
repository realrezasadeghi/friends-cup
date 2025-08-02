import { Player } from "../models";

export interface IPlayerRepository {
  // Player CRUD
  save(player: Player): Promise<void>;
  findById(id: string): Promise<Player | null>;
  findAll(): Promise<Player[]>;
  findActive(): Promise<Player[]>;
  update(player: Player): Promise<void>;
  delete(id: string): Promise<void>;
  softDelete(id: string): Promise<void>;
  
  // Search
  search(query: string): Promise<Player[]>;
  findByEmail(email: string): Promise<Player | null>;
  findByIds(ids: string[]): Promise<Player[]>;
}
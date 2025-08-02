import { HeadToHead } from '../models';

export interface IHeadToHeadRepository {
  save(h2h: HeadToHead): Promise<void>;
  findById(id: string): Promise<HeadToHead | null>;
  findByPlayerIds(
    player1Id: string,
    player2Id: string,
  ): Promise<HeadToHead | null>;
  update(h2h: HeadToHead): Promise<void>;
  findAllByPlayerId(playerId: string): Promise<HeadToHead[]>;
}

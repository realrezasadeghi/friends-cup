import { Player } from '../../domain/models';
import { IPlayerRepository } from '../../domain/repositories/player';

export interface IFindAllPlayerUseCase {
  execute(): Promise<Player[]>;
}

export class FindAllPlayerUseCase implements IFindAllPlayerUseCase {
  constructor(private playerRepository: IPlayerRepository) {}

 async execute(): Promise<Player[]> {
    return await this.playerRepository.findAll();
  }
}

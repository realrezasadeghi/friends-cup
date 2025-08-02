import { ITournamentRepository, Tournament } from '../../domain';

export interface IFindAllTournamentUseCase {
  execute(): Promise<Tournament[]>;
}

export class FindAllTournamentUseCase implements IFindAllTournamentUseCase {
  constructor(private tournamentRepository: ITournamentRepository) {}

  execute(): Promise<Tournament[]> {
    return this.tournamentRepository.findAll();
  }
}

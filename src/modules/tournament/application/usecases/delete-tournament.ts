import { ITournamentRepository } from '../../domain';

export interface IDeleteTournamentUseCase {
  execute(tournamentId: string): Promise<void>;
}

export class DeleteTournamentUseCase implements IDeleteTournamentUseCase {
  constructor(private tournamentRepository: ITournamentRepository) {}

  async execute(tournamentId: string): Promise<void> {
    const tournament = await this.tournamentRepository.findById(tournamentId);

    if (!tournament) {
      throw new Error('RECORD_NOT_FOUND');
    }

    await this.tournamentRepository.delete(tournamentId);
  }
}

import { IEventBus } from '@/src/shared/application';
import { Match, MatchStatus } from '../../domain/models/match';
import { ITournamentRepository } from '../../domain/repositories/tournament';
import { UpdateMatchScoreDto } from '../dtos/update-match-score';

export class UpdateMatchScoreUseCase {
  constructor(
    private tournamentRepository: ITournamentRepository,
    private eventBus: IEventBus,
  ) {}

  async execute(dto: UpdateMatchScoreDto): Promise<void> {
    const matches = await this.tournamentRepository.findMatchesByTournamentId(
      dto.tournamentId,
    );

    const match = matches.find((m) => m.id === dto.matchId);

    if (!match) {
      throw new Error('Match not found');
    }

    const updatedMatch: Match = {
      ...match,
      playedDate: new Date(),
      homeScore: dto.homeScore,
      awayScore: dto.awayScore,
      status: MatchStatus.COMPLETED,
    };

    await this.tournamentRepository.updateMatch(updatedMatch);
  }
}

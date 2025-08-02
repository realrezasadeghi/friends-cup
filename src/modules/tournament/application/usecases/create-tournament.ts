import { IEventBus } from '@/src/shared/application';
import { v4 as uuidv4 } from 'uuid';
import { TournamentCreatedEvent } from '../../domain';
import { Match } from '../../domain/models/match';
import {
  Tournament,
  TournamentStatus,
  TournamentType,
} from '../../domain/models/tournament';
import { ITournamentRepository } from '../../domain/repositories/tournament';
import { FixtureGenerator } from '../../domain/services/fixture-generator';
import { CreateTournamentDto } from '../dtos/create-tournament';

export interface ICreateTournamentUseCase {
  execute(dot: CreateTournamentDto): Promise<Tournament>;
}

export class CreateTournamentUseCase implements ICreateTournamentUseCase {
  constructor(
    private tournamentRepository: ITournamentRepository,
    private fixtureGenerator: FixtureGenerator,
    private eventBus: IEventBus,
  ) {}

  async execute(dto: CreateTournamentDto): Promise<Tournament> {
    this.validateDto(dto);

    const tournament: Tournament = {
      id: uuidv4(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      status: TournamentStatus.DRAFT,
      participantIds: dto.participantIds,
      settings: dto.settings,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await this.tournamentRepository.save(tournament);

    const fixturesData = this.generateFixtures(tournament);

    const matches: Match[] = fixturesData.map((fixture) => ({
      ...fixture,
      id: uuidv4(),
      tournamentId: tournament.id,
    }));

    await this.tournamentRepository.saveMatches(matches);

    this.eventBus.publish(new TournamentCreatedEvent(tournament.id));

    return tournament;
  }

  private validateDto(dto: CreateTournamentDto): void {
    if (!dto.name || dto.name.trim().length === 0) {
      throw new Error('نام تورنمنت الزامی است');
    }

    if (dto.participantIds.length < 2) {
      throw new Error('حداقل 2 شرکت‌کننده لازم است');
    }

    if (dto.type === TournamentType.KNOCKOUT) {
      const participantIdsLength = dto.participantIds.length;

      if ((participantIdsLength & (participantIdsLength - 1)) !== 0) {
        throw new Error(
          'برای تورنمنت حذفی، تعداد شرکت‌کنندگان باید توان 2 باشد',
        );
      }
    }
  }

  private generateFixtures(tournament: Tournament) {
    switch (tournament.type) {
      case TournamentType.ROUND_ROBIN:
        return this.fixtureGenerator.generateRoundRobin(
          tournament.participantIds,
        );
      case TournamentType.KNOCKOUT:
        return this.fixtureGenerator.generateKnockout(
          tournament.participantIds,
        );
      default:
        throw new Error(`نوع تورنمنت ${tournament.type} پشتیبانی نمی‌شود`);
    }
  }
}

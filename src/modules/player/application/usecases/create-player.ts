import { IEventBus } from '@/src/shared/application';
import { v4 as uuidv4 } from 'uuid';
import {
  IPlayerStatsRepository,
  PlayerAvatarColor,
  PlayerCreatedEvent,
  PlayerEmail,
  PlayerName,
  PlayerPhoneNumber,
  PlayerStatsService,
} from '../../domain';
import { Player } from '../../domain/models';
import { IPlayerRepository } from '../../domain/repositories/player';
import { CreatePlayerDto } from '../dots';

export interface ICreatePlayerUseCase {
  execute(player: CreatePlayerDto): Promise<Player>;
}

export class CreatePlayerUseCase implements ICreatePlayerUseCase {
  constructor(
    private playerRepository: IPlayerRepository,
    private statsRepository: IPlayerStatsRepository,
    private statsService: PlayerStatsService,
    private eventBus: IEventBus,
  ) {}

  async execute(dto: CreatePlayerDto): Promise<Player> {
    const playerName = new PlayerName(dto.name);

    const playerEmail = new PlayerEmail(dto?.email);

    const playerAvatarColor = new PlayerAvatarColor(dto.avatarColor);

    const playerPhoneNumber = new PlayerPhoneNumber(dto?.phoneNumber);

    if (playerEmail.toString()) {
      const existingPlayer = await this.playerRepository.findByEmail(
        playerEmail.toString() as string,
      );

      if (existingPlayer) {
        throw new Error('A player with this email already exists');
      }
    }

    const player: Player = {
      id: uuidv4(),
      name: playerName.toString(),
      nickname: dto.nickname?.trim(),
      email: playerEmail?.toString(),
      phoneNumber: playerPhoneNumber?.toString(),
      avatarColor: playerAvatarColor.toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
      isDeleted: false,
    };

    await this.playerRepository.save(player);

    const initialStats = this.statsService.createEmptyStats(player.id);

    await this.statsRepository.save(initialStats);

    // Publish event
    await this.eventBus.publish(new PlayerCreatedEvent(player.id, player));

    return player;
  }
}

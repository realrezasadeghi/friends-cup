import { Model } from "@nozbe/watermelondb";
import { date, field } from "@nozbe/watermelondb/decorators";

export class AwardModel extends Model {
  static table = 'awards';
  
  @field('tournament_id') tournamentId!: string;
  @field('player_id') playerId!: string;
  @field('category') category!: string;
  @field('value') value?: string;
  @date('awarded_at') awardedAt!: Date;
}
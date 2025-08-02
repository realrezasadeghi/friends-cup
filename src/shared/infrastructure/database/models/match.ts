import { Model } from "@nozbe/watermelondb";
import { date, field } from "@nozbe/watermelondb/decorators";

export class MatchModel extends Model {
  static table = 'matches';
  
  @field('tournament_id') tournamentId!: string;
  @field('round') round!: number;
  @field('home_participant_id') homeParticipantId!: string;
  @field('away_participant_id') awayParticipantId!: string;
  @field('home_score') homeScore?: number;
  @field('away_score') awayScore?: number;
  @date('scheduled_date') scheduledDate?: Date;
  @date('played_date') playedDate?: Date;
  @field('status') status!: string;
  @field('is_overtime') isOvertime?: boolean;
  @field('home_penalties') homePenalties?: number;
  @field('away_penalties') awayPenalties?: number;
}

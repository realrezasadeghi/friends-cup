import { Model } from '@nozbe/watermelondb';
import { date, field, readonly } from '@nozbe/watermelondb/decorators';

export class PlayerStatsModel extends Model {
  static table = 'player_stats';

  @field('player_id') playerId!: string;
  @field('tournament_id') tournamentId!: string;
  @field('matches_played') matchesPlayed!: number;
  @field('matches_won') matchesWon!: number;
  @field('matches_drawn') matchesDrawn!: number;
  @field('matches_lost') matchesLost!: number;
  @field('goals_for') goalsFor!: number;
  @field('goals_against') goalsAgainst!: number;
  @field('points') points!: number;
  @field('tournaments_won') tournamentsWon?: number;
  @field('clean_sheets') cleanSheets?: number;
  @field('biggest_win') biggestWin?: string; // JSON string
  @field('current_streak') currentStreak?: string; // JSON string
  @readonly @date('created_at') createdAt!: Date;
  @date('updated_at') updatedAt!: Date;
}

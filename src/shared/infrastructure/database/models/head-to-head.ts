import { Model } from '@nozbe/watermelondb';
import { date, field, readonly } from '@nozbe/watermelondb/decorators';

export class HeadToHeadModel extends Model {
  static table = 'head_to_head';
  
  @field('player1_id') player1Id!: string;
  @field('player2_id') player2Id!: string;
  @field('total_matches') totalMatches!: number;
  @field('player1_wins') player1Wins!: number;
  @field('player2_wins') player2Wins!: number;
  @field('draws') draws!: number;
  @field('player1_goals') player1Goals!: number;
  @field('player2_goals') player2Goals!: number;
  @date('last_match_date') lastMatchDate?: Date;
  @field('last_match_score') lastMatchScore?: string;
  @field('last_match_winner_id') lastMatchWinnerId?: string;
  @readonly @date('created_at') createdAt!: Date;
  @date('updated_at') updatedAt!: Date;
}

import { Model } from '@nozbe/watermelondb';
import { date, field, json, readonly } from '@nozbe/watermelondb/decorators';

export class TournamentModel extends Model {
  static table = 'tournaments';

  @field('name') name!: string;
  @field('description') description?: string;
  @field('type') type!: string;
  @field('status') status!: string;
  @json('participant_ids', (json) => json) participantIds!: string[];
  @json('settings', (json) => json) settings!: any;
  @readonly @date('created_at') createdAt!: Date;
  @date('updated_at') updatedAt!: Date;
}

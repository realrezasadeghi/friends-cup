import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'matches',
  columns: [
    { name: 'tournament_id', type: 'string', isIndexed: true },
    { name: 'round', type: 'number' },
    { name: 'home_participant_id', type: 'string' },
    { name: 'away_participant_id', type: 'string' },
    { name: 'home_score', type: 'number', isOptional: true },
    { name: 'away_score', type: 'number', isOptional: true },
    { name: 'scheduled_date', type: 'number', isOptional: true },
    { name: 'played_date', type: 'number', isOptional: true },
    { name: 'status', type: 'string' },
    { name: 'is_overtime', type: 'boolean', isOptional: true },
    { name: 'home_penalties', type: 'number', isOptional: true },
    { name: 'away_penalties', type: 'number', isOptional: true },
  ],
});

import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'awards',
  columns: [
    { name: 'tournament_id', type: 'string', isIndexed: true },
    { name: 'player_id', type: 'string', isIndexed: true },
    { name: 'category', type: 'string' }, // champion, runner_up, top_scorer, etc.
    { name: 'value', type: 'string', isOptional: true },
    { name: 'awarded_at', type: 'number' },
  ],
});

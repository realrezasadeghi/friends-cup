import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'player_stats',
  columns: [
    { name: 'player_id', type: 'string', isIndexed: true },
    { name: 'tournament_id', type: 'string', isIndexed: true },
    { name: 'matches_played', type: 'number' },
    { name: 'matches_won', type: 'number' },
    { name: 'matches_drawn', type: 'number' },
    { name: 'matches_lost', type: 'number' },
    { name: 'goals_for', type: 'number' },
    { name: 'goals_against', type: 'number' },
    { name: 'points', type: 'number' },
  ],
});

import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'head_to_head',
  columns: [
    { name: 'player1_id', type: 'string', isIndexed: true },
    { name: 'player2_id', type: 'string', isIndexed: true },
    { name: 'total_matches', type: 'number' },
    { name: 'player1_wins', type: 'number' },
    { name: 'player2_wins', type: 'number' },
    { name: 'draws', type: 'number' },
    { name: 'player1_goals', type: 'number' },
    { name: 'player2_goals', type: 'number' },
    { name: 'last_match_date', type: 'number', isOptional: true },
    { name: 'last_match_score', type: 'string', isOptional: true },
    { name: 'last_match_winner_id', type: 'string', isOptional: true },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});

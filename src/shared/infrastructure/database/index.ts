import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { AwardModel } from './models/award';
import { MatchModel } from './models/match';
import { PlayerModel } from './models/player';
import { PlayerStatsModel } from './models/player-state';
import { SettingsModel } from './models/settings';
import { TournamentModel } from './models/tournament';
import { schema } from './schema';

const adapter = new SQLiteAdapter({
  schema,
  dbName: 'FriendsCup',
  onSetUpError: (error) => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [
    TournamentModel,
    MatchModel,
    PlayerModel,
    PlayerStatsModel,
    AwardModel,
    SettingsModel,
  ],
});

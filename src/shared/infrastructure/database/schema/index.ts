import { appSchema } from '@nozbe/watermelondb';
import awards from './awards';
import headToHead from './head-to-head';
import matches from './matches';
import playerStats from './player-stats';
import players from './players';
import settings from './settings';
import tournaments from './tournaments';

export const schema = appSchema({
  version: 1,
  tables: [
    tournaments,
    matches,
    players,
    playerStats,
    settings,
    awards,
    headToHead,
  ],
});

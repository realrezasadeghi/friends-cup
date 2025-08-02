import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'settings',
  columns: [
    { name: 'key', type: 'string', isIndexed: true },
    { name: 'value', type: 'string' },
    { name: 'updated_at', type: 'number' },
  ],
});

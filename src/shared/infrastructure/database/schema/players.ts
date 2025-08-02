import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'players',
  columns: [
    { name: 'name', type: 'string' },
    { name: 'nickname', type: 'string', isOptional: true },
    { name: 'avatar_color', type: 'string' },
    { name: 'email', type: 'string', isOptional: true },
    { name: 'phone_number', type: 'string', isOptional: true },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
    { name: 'is_deleted', type: 'boolean' },
  ],
});

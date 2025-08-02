import { tableSchema } from '@nozbe/watermelondb';

export default tableSchema({
  name: 'tournaments',
  columns: [
    { name: 'name', type: 'string' },
    { name: 'description', type: 'string', isOptional: true },
    { name: 'type', type: 'string' },
    { name: 'status', type: 'string' },
    { name: 'participant_ids', type: 'string' }, // JSON array
    { name: 'settings', type: 'string' }, // JSON object
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
  ],
});

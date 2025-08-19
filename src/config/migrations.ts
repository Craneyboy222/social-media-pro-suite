/* Migration configuration */

import { Client } from 'pg';
import path from 'path';
import { migrate } from 'node-pg-migrate';

const runMigrations = async () => {
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });
  await client.connect();

  try {
    await migrate({
      client,
      dir: path.resolve(__dirname, '../migrations'),
      direction: 'up'
    });
  } catch (err) {
    console.error('Migration failed', err);
  } finally {
    await client.end();
  }
};

export default runMigrations;
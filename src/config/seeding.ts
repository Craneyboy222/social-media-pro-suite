/* Seeding configuration */

import { query } from './database';

const seedDatabase = async () => {
  try {
    await query('INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)', ['admin', 'admin@example.com', 'hashed_password']);
    console.log('Database seeding completed');
  } catch (err) {
    console.error('Seeding failed', err);
  }
};

export default seedDatabase;
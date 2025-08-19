import { seedDatabase } from '../utils/seeding';

const seedData = `
  INSERT INTO users (username, email, password_hash, profile_data) VALUES
  ('john_doe', 'john@example.com', 'hashed_password', '{}'),
  ('jane_doe', 'jane@example.com', 'hashed_password', '{}');

  INSERT INTO posts (user_id, content, media_url, privacy_settings) VALUES
  (1, 'Hello World!', 'http://example.com/image.png', '{}'),
  (2, 'Another post', 'http://example.com/image2.png', '{}');
`;

export const seed = async () => {
  try {
    await seedDatabase(seedData);
  } catch (err) {
    console.error('Seeding error', err);
  }
};

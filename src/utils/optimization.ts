import { Pool } from 'pg';

export const createDbConnectionPool = () => {
  return new Pool({
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });
};

export const optimizeQueries = () => {
  // Ensure indexes are created for frequently queried columns
  return [
    'CREATE INDEX ON posts (user_id);',
    'CREATE INDEX ON comments (post_id);',
    'CREATE INDEX ON messages (sender_id, receiver_id);'
  ];
};

export const configureCDN = () => {
  // Configuration for a CDN like CloudFront
  return {
    distributionId: 'YOUR_DISTRIBUTION_ID',
    originPath: '/static',
    enabled: true
  };
};
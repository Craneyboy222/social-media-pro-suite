/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 5, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before an idle connection is closed
  connectionTimeoutMillis: 2000, // Time to wait before timing out when connecting
  logging: true // Enable logging for connection pool events
};

export const DATABASE_RETRY_OPTIONS = {
  retries: 5, // Number of times to retry a connection
  minTimeout: 1000, // Minimum time between retries
  maxTimeout: 5000 // Maximum time between retries
};
/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 5,  // Minimum number of connections
  idleTimeoutMillis: 30000, // 30 seconds
  connectionTimeoutMillis: 2000, // 2 seconds
  logErrors: true,
  logLevel: 'error',
  errorHandler: (error: Error) => {
    console.error('Database connection error:', error);
  }
};
/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections in the pool
  min: 5, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // How long a connection is allowed to remain idle before being closed
  connectionTimeoutMillis: 2000 // How long to wait before timing out when connecting a new client
};

export const CONNECTION_POOL_ERROR_CODES = {
  TIMEOUT: 'CONNECTION_POOL_TIMEOUT',
  CONNECTION_REFUSED: 'CONNECTION_POOL_REFUSED',
  CONNECTION_RESET: 'CONNECTION_POOL_RESET'
};
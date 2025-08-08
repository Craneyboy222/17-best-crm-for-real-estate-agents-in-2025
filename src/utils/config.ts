export const config = {
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
  jwtSecret: process.env.JWT_SECRET || 'supersecret',
  databaseUrl: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb'
};
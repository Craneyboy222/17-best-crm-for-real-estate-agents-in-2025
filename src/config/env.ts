import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/realestatecrm',
  JWT_SECRET: process.env.JWT_SECRET || 'your-secure-jwt-secret',
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
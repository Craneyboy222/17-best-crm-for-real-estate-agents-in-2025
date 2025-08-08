export const securityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'defaultSecret',
  bcryptSaltRounds: 10,
  tokenExpiration: '1h',
};
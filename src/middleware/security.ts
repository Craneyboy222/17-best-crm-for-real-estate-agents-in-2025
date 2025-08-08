import helmet from 'helmet';

export const securityMiddleware = helmet({
  contentSecurityPolicy: false,
  frameguard: { action: 'deny' },
  hidePoweredBy: true,
  xssFilter: true,
});
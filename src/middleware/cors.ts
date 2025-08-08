import cors from 'cors';

export const corsOptions = {
  origin: 'https://example.com',
  optionsSuccessStatus: 200,
};

export const corsMiddleware = cors(corsOptions);
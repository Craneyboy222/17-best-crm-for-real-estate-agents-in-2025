import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());

// Placeholder for route imports
// import leadRoutes from './routes/leadRoutes';
// app.use('/api/leads', leadRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to Real Estate CRM');
});

export default app;
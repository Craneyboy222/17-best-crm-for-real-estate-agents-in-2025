import express from 'express';
import { body, param } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { validateRequest } from '../middlewares/validateRequest';
import { requireAuth } from '../middlewares/requireAuth';
import { User } from '../models/User';
import { logger } from '../utils/logger';

const router = express.Router();

// User registration
router.post(
  '/signup',
  [
    body('name').isString().notEmpty(),
    body('email').isEmail(),
    body('password').isString().isLength({ min: 6 })
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).send({ error: 'Email in use' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = new User({ name, email, password_hash: passwordHash });
      await user.save();

      const userJwt = jwt.sign(
        {
          id: user.id,
          email: user.email
        },
        process.env.JWT_KEY!
      );

      res.status(201).send({ user, token: userJwt });
    } catch (error) {
      logger.error('Error signing up user', error);
      res.status(500).send({ error: 'Internal Server Error' });
    }
  }
);

// User login
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').isString().notEmpty()
  ],
  validateRequest,
  async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).send({ error: 'Invalid credentials' });
      }

      const passwordsMatch = await bcrypt.compare(password, user.password_hash);
      if (!passwordsMatch) {
        return res.status(400).send({ error: 'Invalid credentials' });
      }

      const userJwt = jwt.sign(
        {
          id: user.id,
          email: user.email
        },
        process.env.JWT_KEY!
      );

      res.status(200).send({ user, token: userJwt });
    } catch (error) {
      logger.error('Error logging in user', error);
      res.status(500).send({ error: 'Internal Server Error' });
    }
  }
);

// Get current user
router.get('/current', requireAuth, async (req: Request, res: Response) => {
  res.send({ currentUser: req.currentUser || null });
});

// User logout
router.post('/logout', requireAuth, (req: Request, res: Response) => {
  // Invalidate JWT (e.g., by blacklisting, not implemented here)
  res.status(200).send({ message: 'Logged out successfully' });
});

export { router as userRouter };
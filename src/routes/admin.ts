import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin, authorizeAdmin } from '../middleware/auth';
import { logError } from '../middleware/logging';
import { getAllUsers, getUser, createUser, updateUser, deleteUser } from '../controllers/adminController';

const router = express.Router();

// Middleware for admin authentication and authorization
router.use(authenticateAdmin);
router.use(authorizeAdmin);

// Route to get all users
router.get('/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to get a specific user
router.get('/users/:id', param('id').isInt(), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await getUser(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to create a new user
router.post('/users',
  body('name').isString(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      logError(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route to update an existing user
router.put('/users/:id',
  param('id').isInt(),
  body('name').optional().isString(),
  body('email').optional().isEmail(),
  body('password').optional().isLength({ min: 6 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await updateUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json(user);
    } catch (error) {
      logError(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route to delete a user
router.delete('/users/:id', param('id').isInt(), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const success = await deleteUser(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;

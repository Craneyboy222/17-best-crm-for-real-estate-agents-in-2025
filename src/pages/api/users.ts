import { NextApiRequest, NextApiResponse } from 'next';
import { getUsers, getUserById, updateUser, deleteUser } from '../../lib/db';
import { authenticate } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const user = authenticate(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'GET') {
      const users = await getUsers();
      return res.status(200).json(users);
    }

    if (req.method === 'PUT') {
      const { id, name, email } = req.body;
      if (!id || !name || !email) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      await updateUser(id, { name, email });
      return res.status(200).json({ message: 'User updated successfully' });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) {
        return res.status(400).json({ error: 'User ID is required' });
      }
      await deleteUser(id);
      return res.status(200).json({ message: 'User deleted successfully' });
    }

    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
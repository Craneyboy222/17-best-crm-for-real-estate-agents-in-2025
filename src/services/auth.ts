import jwt from 'jsonwebtoken';
import { User } from '../types/auth';
import { getUserByEmail } from '../database/userQueries';
import bcrypt from 'bcrypt';

export const generateToken = (user: User) => {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });
};

export const getUserFromToken = async (token: string): Promise<User | null> => {
  const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
  return await getUserByEmail(decoded.email);
};

export const authenticateUser = async (email: string, password: string): Promise<string | null> => {
  const user = await getUserByEmail(email);
  if (user && bcrypt.compareSync(password, user.passwordHash)) {
    return generateToken(user);
  }
  return null;
};
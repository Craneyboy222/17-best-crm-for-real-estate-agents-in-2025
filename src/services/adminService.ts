import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user';
import { Role } from '../models/role';

// Middleware to check user's role
export const checkRole = (roles: Array<string>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user: User = await User.findById(req.userId);
      if (!user || !roles.includes(user.role)) {
        return res.status(403).json({ message: 'Access forbidden: insufficient rights' });
      }
      next();
    } catch (error) {
      console.error('Error checking role:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  };
};

// Function to manage user roles
export const assignRole = async (userId: number, roleName: string) => {
  try {
    const user = await User.findById(userId);
    const role = await Role.findByName(roleName);
    if (user && role) {
      user.role = role.name;
      await user.save();
      console.log(`Assigned role ${roleName} to user ${user.name}`);
    }
  } catch (error) {
    console.error('Error assigning role:', error);
  }
};
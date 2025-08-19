import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';

// Admin business logic with role-based access
class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const userRepository = getRepository(User);
      const users = await userRepository.find();
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    const { id, role } = req.body;
    try {
      const userRepository = getRepository(User);
      const user = await userRepository.findOne(id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      user.role = role;
      await userRepository.save(user);
      res.json({ message: 'User role updated successfully' });
    } catch (error) {
      console.error('Error updating user role:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new AdminService();
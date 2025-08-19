import { RequestHandler } from 'express';

export const testAuthMiddleware: RequestHandler = (req, res, next) => {
  req.user = { id: 1, username: 'testuser', email: 'testuser@example.com' };
  next();
};

export const testDatabaseConnection = async () => {
  // test database setup
};
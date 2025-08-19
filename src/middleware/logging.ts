import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

const logger = morgan('combined', {
  skip: (req: Request, res: Response) => res.statusCode < 400,
  stream: process.stderr,
});

const loggingMiddleware = (req: Request, res: Response, next: NextFunction) => {
  logger(req, res, next);
};

export default loggingMiddleware;

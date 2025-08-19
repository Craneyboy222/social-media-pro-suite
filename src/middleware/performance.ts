import express from 'express';
import compression from 'compression';
import { cacheMiddleware } from '../services/cache';

const performanceMiddleware = express.Router();

performanceMiddleware.use(compression());
performanceMiddleware.use(cacheMiddleware);

export default performanceMiddleware;
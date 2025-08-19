import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { Analytics } from '../entities/Analytics';

// Analytics service with data tracking
class AnalyticsService {
  async trackUserActivity(req: Request, res: Response, next: NextFunction) {
    const { userId, activityType, metadata } = req.body;
    try {
      const analyticsRepository = getRepository(Analytics);
      const activity = analyticsRepository.create({ userId, activityType, metadata });
      await analyticsRepository.save(activity);
      res.status(201).json({ message: 'Activity tracked successfully' });
    } catch (error) {
      console.error('Error tracking activity:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getUserAnalytics(req: Request, res: Response, next: NextFunction) {
    const { userId } = req.params;
    try {
      const analyticsRepository = getRepository(Analytics);
      const analyticsData = await analyticsRepository.find({ where: { userId } });
      res.json(analyticsData);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new AnalyticsService();
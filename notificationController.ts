import { Request, Response, NextFunction } from 'express';
import { NotificationService } from '@/services/notificationService';

export class NotificationController {
  static async getNotifications(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const notifications = await NotificationService.getNotificationsByUserId(userId);

      res.status(200).json(notifications);
    } catch (error) {
      next(error);
    }
  }
}

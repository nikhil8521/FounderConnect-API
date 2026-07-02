import { Router } from 'express';
import { NotificationController } from '@/controllers/notificationController';
import { authMiddleware } from '@/middleware/auth';

const router = Router();

router.get('/', authMiddleware, NotificationController.getNotifications);

export default router;

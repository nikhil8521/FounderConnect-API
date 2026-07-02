import prisma from '@/config/prisma';

export class NotificationService {
  static async createNotification(userId: string, message: string) {
    return prisma.notification.create({
      data: {
        userId,
        message,
      },
    });
  }

  static async getNotificationsByUserId(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}

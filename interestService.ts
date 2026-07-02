import prisma from '@/config/prisma';
import { publisher } from '@/config/redis';
import { AppError } from '@/middleware/error';

export class InterestService {
  static async expressInterest(investorId: string, startupId: string) {
    // Check if startup exists and get founder info
    const startup = await prisma.startup.findUnique({
      where: { id: startupId },
      include: { founder: true },
    });

    if (!startup) {
      throw new AppError('Startup not found', 404);
    }

    // Check for duplicate interest
    const existingInterest = await prisma.interest.findUnique({
      where: {
        investorId_startupId: {
          investorId,
          startupId,
        },
      },
    });

    if (existingInterest) {
      throw new AppError('Already interested', 409);
    }

    // Save interest in PostgreSQL
    const interest = await prisma.interest.create({
      data: {
        investorId,
        startupId,
      },
    });

    // Publish Redis event
    const eventPayload = {
      founderId: startup.founderId,
      message: `An investor is interested in your startup: ${startup.name}`,
    };
    
    await publisher.publish('new_interest', JSON.stringify(eventPayload));

    return interest;
  }
}

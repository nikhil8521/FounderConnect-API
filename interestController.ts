import { Request, Response, NextFunction } from 'express';
import { InterestService } from '@/services/interestService';

export class InterestController {
  static async expressInterest(req: Request, res: Response, next: NextFunction) {
    try {
      const { startupId } = req.body;
      const investorId = req.user!.userId;

      await InterestService.expressInterest(investorId, startupId);

      res.status(200).json({
        message: 'Interest submitted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

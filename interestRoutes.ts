import { Router } from 'express';
import { InterestController } from '@/controllers/interestController';
import { authMiddleware } from '@/middleware/auth';
import { validate } from '@/middleware/validate';
import { z } from 'zod';

const router = Router();

const expressInterestSchema = z.object({
  body: z.object({
    startupId: z.string().uuid(),
  }),
});

router.post(
  '/express',
  authMiddleware,
  validate(expressInterestSchema),
  InterestController.expressInterest
);

export default router;

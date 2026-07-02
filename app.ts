import express from 'express';
import interestRoutes from '@/routes/interestRoutes';
import notificationRoutes from '@/routes/notificationRoutes';
import { errorHandler } from '@/middleware/error';

const app = express();

app.use(express.json());

// Routes
app.use('/api/interests', interestRoutes);
app.use('/api/notifications', notificationRoutes);

// Error Handling
app.use(errorHandler);

export default app;

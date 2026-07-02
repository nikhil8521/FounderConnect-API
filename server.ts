import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import { env } from '@/config/env';
import { connectRedis } from '@/config/redis';
import { setupSockets } from '@/sockets';

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

const startServer = async () => {
  try {
    await connectRedis();
    setupSockets(io);

    const PORT = env.PORT || 3000;
    server.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

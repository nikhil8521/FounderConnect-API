import { createClient } from 'redis';
import { env } from './env';

const publisher = createClient({ url: env.REDIS_URL });
const subscriber = createClient({ url: env.REDIS_URL });

publisher.on('error', (err) => console.error('Redis Publisher Error', err));
subscriber.on('error', (err) => console.error('Redis Subscriber Error', err));

export const connectRedis = async () => {
  await publisher.connect();
  await subscriber.connect();
  console.log('✅ Connected to Redis');
};

export { publisher, subscriber };

import redis from 'redis';

// Cache service with Redis integration
class CacheService {
  private client: redis.RedisClient;

  constructor() {
    this.client = redis.createClient();
    this.client.on('error', (err) => {
      console.error('Redis error:', err);
    });
  }

  set(key: string, value: string, expiry: number) {
    this.client.set(key, value, 'EX', expiry);
  }

  get(key: string): Promise<string | null> {
    return new Promise((resolve, reject) => {
      this.client.get(key, (err, result) => {
        if (err) {
          return reject(err);
        }
        resolve(result);
      });
    });
  }
}

export default new CacheService();
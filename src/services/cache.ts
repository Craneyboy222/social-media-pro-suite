import Redis from 'ioredis';

const redis = new Redis();

export const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl;
  redis.get(key, (err, cachedResponse) => {
    if (err) throw err;
    if (cachedResponse) {
      res.send(JSON.parse(cachedResponse));
    } else {
      res.sendResponse = res.send;
      res.send = (body) => {
        redis.set(key, JSON.stringify(body), 'EX', 3600);
        res.sendResponse(body);
      };
      next();
    }
  });
};

export default redis;
import Redis from 'ioredis';

const redis = new Redis();

export const cacheMiddleware = async (req, res, next) => {
  const key = req.originalUrl;
  const cachedData = await redis.get(key);
  if (cachedData) {
    return res.send(JSON.parse(cachedData));
  }
  res.sendResponse = res.send;
  res.send = (body) => {
    redis.set(key, JSON.stringify(body), 'EX', 3600); // Cache for 1 hour
    res.sendResponse(body);
  };
  next();
};

export default redis;
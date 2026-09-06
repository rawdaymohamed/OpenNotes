import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { redisClient } from "../config/redis.js";

export const createApiRateLimiter = () => {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    store: new RedisStore({
      sendCommand: (...args: string[]) => redisClient.sendCommand(args),
    }),

    message: {
      message: "Too many requests. Please try again later.",
    },
  });
};

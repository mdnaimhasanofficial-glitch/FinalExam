import { rateLimit } from "express-rate-limit";

const make = (limit, message) =>
  rateLimit({ windowMs: 15 * 60 * 1000, limit, message: { success: false, message } });

export const apiLimiter = make(300, "Too many requests, try again later");
export const authLimiter = make(20, "Too many login attempts, try after 15 minutes");

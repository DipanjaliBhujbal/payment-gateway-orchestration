const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  port: Number(process.env.PORT || 5000),

  nodeEnv: process.env.NODE_ENV || "development",

  frontendUrl:
    process.env.FRONTEND_URL || "http://localhost:5173",

  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/payment_orchestration",

  dbSsl: process.env.DB_SSL === "true",

  redisUrl:
    process.env.REDIS_URL || "redis://localhost:6379",

  jwtSecret:
    process.env.JWT_SECRET ||
    "development_secret_change_me",

  jwtExpiresIn:
    process.env.JWT_EXPIRES_IN || "1d",

  razorpayKeyId:
    process.env.RAZORPAY_KEY_ID || "",

  razorpayKeySecret:
    process.env.RAZORPAY_KEY_SECRET || "",

  razorpayWebhookSecret:
    process.env.RAZORPAY_WEBHOOK_SECRET || "",

  rateLimitWindowMs:
    Number(process.env.RATE_LIMIT_WINDOW_MS || 900000),

  rateLimitMax:
    Number(process.env.RATE_LIMIT_MAX || 100)
};
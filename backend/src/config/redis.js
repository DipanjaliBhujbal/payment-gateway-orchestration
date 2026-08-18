const Redis = require("ioredis");
const env = require("./env");

let redis = null;

function getRedis() {
  if (!redis) {
    redis = new Redis(env.redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false
    });

    redis.on("error", (error) => {
      console.error(
        "Redis error:",
        error.message
      );
    });
  }

  return redis;
}

async function connectRedis() {
  const client = getRedis();

  if (client.status === "wait") {
    await client.connect();
  }

  return client;
}

async function closeRedis() {
  if (redis && redis.status !== "end") {
    await redis.quit();
  }
}

module.exports = {
  getRedis,
  connectRedis,
  closeRedis
};
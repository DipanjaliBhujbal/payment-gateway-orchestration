const app =
  require("./app");

const env =
  require("./config/env");

const {
  testConnection,
  closePool
} = require("./config/db");

const {
  connectRedis,
  closeRedis
} = require("./config/redis");

const {
  startPaymentRetryJob
} = require(
  "./jobs/paymentRetry.job"
);

const {
  startWebhookJob
} = require(
  "./jobs/webhook.job"
);

let server;
let retryJob;

async function startServer() {
  try {

    /*
     * PostgreSQL
     */
    await testConnection();

    console.log(
      "PostgreSQL connected."
    );

    /*
     * Redis
     */
    try {
      await connectRedis();

      console.log(
        "Redis connected."
      );

    } catch (error) {

      console.warn(
        "Redis is not available:",
        error.message
      );

    }

    /*
     * Express
     */
    server =
      app.listen(
        env.port,
        () => {
          console.log(
            `Backend server running on http://localhost:${env.port}`
          );
        }
      );

    /*
     * Jobs
     */
    retryJob =
      startPaymentRetryJob();

    startWebhookJob();

  } catch (error) {

    console.error(
      "Server startup failed:",
      error
    );

    process.exit(1);
  }
}

async function shutdown(
  signal
) {
  console.log(
    `${signal} received. Shutting down...`
  );

  if (retryJob) {
    clearInterval(
      retryJob
    );
  }

  if (server) {
    server.close(
      async () => {

        await closeRedis()
          .catch(() => {});

        await closePool()
          .catch(() => {});

        process.exit(0);
      }
    );
  }
}

process.on(
  "SIGINT",
  () => shutdown("SIGINT")
);

process.on(
  "SIGTERM",
  () => shutdown("SIGTERM")
);

startServer();
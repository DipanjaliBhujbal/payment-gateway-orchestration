const express =
  require("express");

const cors =
  require("cors");

const env =
  require("./config/env");

const {
  apiRateLimiter
} = require(
  "./middleware/rateLimit.middleware"
);

const {
  notFoundHandler,
  errorHandler
} = require(
  "./middleware/error.middleware"
);

const authRoutes =
  require("./routes/auth.routes");

const paymentRoutes =
  require("./routes/payment.routes");

const transactionRoutes =
  require(
    "./routes/transaction.routes"
  );

const webhookRoutes =
  require(
    "./routes/webhook.routes"
  );

const app =
  express();

app.disable(
  "x-powered-by"
);

app.use(
  cors({
    origin:
      env.frontendUrl,

    credentials: true
  })
);

/*
  Webhook route must come
  before express.json()
*/
app.use(
  "/api/webhooks",
  webhookRoutes
);

app.use(
  express.json({
    limit: "1mb"
  })
);

app.use(
  express.urlencoded({
    extended: true
  })
);

app.use(
  apiRateLimiter
);

app.get(
  "/",
  (req, res) => {
    res.json({
      success: true,
      message:
        "Payment Gateway Orchestration Backend is running."
    });
  }
);

app.get(
  "/api/health",
  (req, res) => {
    res.json({
      success: true,
      status: "UP",
      service:
        "payment-gateway-orchestration"
    });
  }
);

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/payments",
  paymentRoutes
);

app.use(
  "/api/transactions",
  transactionRoutes
);

app.use(
  notFoundHandler
);

app.use(
  errorHandler
);

module.exports = app;
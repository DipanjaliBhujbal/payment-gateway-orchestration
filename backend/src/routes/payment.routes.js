const express =
  require("express");

const paymentController =
  require(
    "../controllers/payment.controller"
  );

const {
  authenticate
} = require(
  "../middleware/auth.middleware"
);

const {
  validate
} = require(
  "../middleware/validation.middleware"
);

const {
  requireIdempotencyKey
} = require(
  "../middleware/idempotency.middleware"
);

const {
  validateCreatePayment
} = require(
  "../validators/payment.validator"
);

const router =
  express.Router();

router.use(authenticate);

router.post(
  "/",
  requireIdempotencyKey,
  validate(validateCreatePayment),
  paymentController.createPayment
);

router.get(
  "/:id",
  paymentController.getPayment
);

router.post(
  "/:id/retry",
  paymentController.retryPayment
);

module.exports = router;
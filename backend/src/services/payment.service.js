const crypto = require("crypto");

const paymentModel =
  require("../models/payment.model");

const transactionModel =
  require("../models/transaction.model");

const {
  getPaymentGateway
} = require("../gateways/gateway.factory");

const {
  PAYMENT_STATUS,
  PAYMENT_GATEWAY
} = require("../utils/constants");


async function createPayment({
  userId,
  customerId,
  amount,
  currency
}) {
  // =========================================
  // DEBUG: PAYMENT REQUEST
  // =========================================

  console.log("=================================");
  console.log("CREATE PAYMENT CALLED");
  console.log(
    "PAYMENT_GATEWAY:",
    process.env.PAYMENT_GATEWAY
  );

  // =========================================
  // 1. Get configured payment gateway
  // =========================================

  const gateway =
    getPaymentGateway();

  console.log(
    "ACTUAL GATEWAY:",
    gateway.constructor.name
  );

  // =========================================
  // 2. Get gateway name
  // =========================================

  const gatewayName = (
    process.env.PAYMENT_GATEWAY ||
    PAYMENT_GATEWAY.MOCK
  ).toLowerCase();

  console.log(
    "Selected Payment Gateway:",
    gatewayName
  );

  // =========================================
  // 3. Generate unique receipt
  // =========================================

  const receipt =
    `receipt_${crypto
      .randomUUID()
      .replace(/-/g, "")
      .slice(0, 20)}`;

  // =========================================
  // 4. Create order through gateway
  // =========================================

  const order =
    await gateway.createOrder({
      amount,
      currency,
      customerId,
      receipt
    });

  console.log(
    "Gateway response:",
    order
  );

  // =========================================
  // 5. Determine payment status
  // =========================================

  let paymentStatus =
    PAYMENT_STATUS.PENDING;

  if (order.status === "SUCCESS") {
    paymentStatus =
      PAYMENT_STATUS.SUCCESS;
  }

  if (order.status === "FAILED") {
    paymentStatus =
      PAYMENT_STATUS.FAILED;
  }

  // =========================================
  // 6. Get gateway order ID
  // =========================================

  const gatewayOrderId =
    order.orderId ||
    order.id ||
    null;

  // =========================================
  // 7. Get gateway payment ID
  // =========================================

  const gatewayPaymentId =
    order.paymentId ||
    null;

  // =========================================
  // 8. Save payment in PostgreSQL
  // =========================================

  const payment =
    await paymentModel.createPayment({
      userId,

      customerId,

      amount,

      currency,

      gateway:
        gatewayName,

      status:
        paymentStatus,

      /*
       * Existing database column is:
       *
       * razorpay_order_id
       *
       * For Mock Gateway we temporarily
       * store the mock order ID here.
       */

      razorpayOrderId:
        gatewayOrderId
    });

  // =========================================
  // 9. Save transaction in PostgreSQL
  // =========================================

  const transaction =
    await transactionModel.createTransaction({
      paymentId:
        payment.id,

      userId,

      gateway:
        gatewayName,

      gatewayTransactionId:
        gatewayPaymentId ||
        gatewayOrderId,

      status:
        paymentStatus,

      amount,

      currency
    });

  // =========================================
  // 10. Return response
  // =========================================

  return {
    success:
      paymentStatus ===
      PAYMENT_STATUS.SUCCESS,

    message:
      order.message ||
      "Payment processed.",

    payment,

    transaction,

    gateway: {
      name:
        gatewayName,

      orderId:
        gatewayOrderId,

      paymentId:
        gatewayPaymentId,

      amount:
        order.amount ||
        amount,

      currency:
        order.currency ||
        currency,

      status:
        order.status ||
        paymentStatus
    }
  };
}


// =========================================
// GET PAYMENT
// =========================================

async function getPayment(
  id,
  userId
) {
  const payment =
    await paymentModel.findById(
      id,
      userId
    );

  if (!payment) {
    const error =
      new Error(
        "Payment not found."
      );

    error.statusCode = 404;

    throw error;
  }

  return payment;
}


// =========================================
// RETRY PAYMENT
// =========================================

async function retryPayment(
  id,
  userId
) {
  const payment =
    await paymentModel.findById(
      id,
      userId
    );

  if (!payment) {
    const error =
      new Error(
        "Payment not found."
      );

    error.statusCode = 404;

    throw error;
  }

  if (
    ![
      PAYMENT_STATUS.FAILED,
      PAYMENT_STATUS.PENDING
    ].includes(payment.status)
  ) {
    const error =
      new Error(
        "Only failed or pending payments can be retried."
      );

    error.statusCode = 400;

    throw error;
  }

  return createPayment({
    userId,

    customerId:
      payment.customer_id,

    amount:
      payment.amount,

    currency:
      payment.currency
  });
}


// =========================================
// MARK PAYMENT SUCCESS
// =========================================

async function markPaymentSuccess({
  paymentId,
  razorpayPaymentId
}) {
  return paymentModel.updateStatus(
    paymentId,
    PAYMENT_STATUS.SUCCESS,
    {
      razorpayPaymentId
    }
  );
}


// =========================================
// MARK PAYMENT FAILED
// =========================================

async function markPaymentFailed({
  paymentId,
  razorpayPaymentId,
  failureReason
}) {
  return paymentModel.updateStatus(
    paymentId,
    PAYMENT_STATUS.FAILED,
    {
      razorpayPaymentId,
      failureReason
    }
  );
}


// =========================================
// FIND PAYMENT BY GATEWAY ORDER ID
// =========================================

async function findByRazorpayOrderId(
  orderId
) {
  return paymentModel.findByRazorpayOrderId(
    orderId
  );
}


// =========================================
// EXPORT
// =========================================

module.exports = {
  createPayment,
  getPayment,
  retryPayment,
  markPaymentSuccess,
  markPaymentFailed,
  findByRazorpayOrderId
};
const PAYMENT_STATUS = Object.freeze({
  CREATED: "CREATED",
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  REFUNDED: "REFUNDED"
});

const PAYMENT_GATEWAY = Object.freeze({
  MOCK: "mock",
  RAZORPAY: "razorpay"
});

module.exports = {
  PAYMENT_STATUS,
  PAYMENT_GATEWAY
};
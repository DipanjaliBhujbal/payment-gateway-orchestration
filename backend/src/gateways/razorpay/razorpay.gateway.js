const crypto =
  require("crypto");

const PaymentGateway =
  require("../gateway.interface");

const {
  getRazorpay
} = require(
  "../../config/razorpay"
);

const env =
  require("../../config/env");

class RazorpayGateway
  extends PaymentGateway {

  constructor() {
    super();

    this.client =
      getRazorpay();
  }

  async createOrder({
    amount,
    currency,
    receipt
  }) {
    return this.client.orders.create({
      amount:
        Math.round(
          Number(amount) * 100
        ),

      currency,

      receipt
    });
  }

  verifyPaymentSignature({
    orderId,
    paymentId,
    signature
  }) {
    const expected =
      crypto
        .createHmac(
          "sha256",
          env.razorpayKeySecret
        )
        .update(
          `${orderId}|${paymentId}`
        )
        .digest("hex");

    return expected === signature;
  }

  verifyWebhookSignature(
    rawBody,
    signature
  ) {
    const expected =
      crypto
        .createHmac(
          "sha256",
          env.razorpayWebhookSecret
        )
        .update(rawBody)
        .digest("hex");

    return expected === signature;
  }
}

module.exports =
  RazorpayGateway;
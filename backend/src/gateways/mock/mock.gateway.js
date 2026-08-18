const PaymentGateway = require("../gateway.interface");

class MockGateway extends PaymentGateway {

  async createOrder({
    amount,
    currency,
    customerId
  }) {

    // Simulate gateway processing
    await new Promise((resolve) =>
      setTimeout(resolve, 500)
    );

    // For testing:
    // amount <= 1000  -> SUCCESS
    // amount > 1000   -> FAILED

    if (Number(amount) > 1000) {
      return {
        success: false,

        gateway: "mock",

        status: "FAILED",

        message:
          "Mock payment failed because amount is greater than 1000.",

        orderId:
          `mock_order_${Date.now()}`
      };
    }

    return {
      success: true,

      gateway: "mock",

      status: "SUCCESS",

      message:
        "Mock payment successful.",

      orderId:
        `mock_order_${Date.now()}`,

      paymentId:
        `mock_payment_${Date.now()}`,

      amount,
      currency,
      customerId
    };
  }

  verifyPaymentSignature() {
    return true;
  }

  verifyWebhookSignature() {
    return true;
  }
}

module.exports = MockGateway;
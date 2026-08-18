const MockGateway = require("./mock/mock.gateway");
const RazorpayGateway = require("./razorpay/razorpay.gateway");

function getPaymentGateway() {
  const gatewayName =
    process.env.PAYMENT_GATEWAY || "mock";

  if (gatewayName === "mock") {
    return new MockGateway();
  }

  if (gatewayName === "razorpay") {
    return new RazorpayGateway();
  }

  throw new Error(
    `Unsupported payment gateway: ${gatewayName}`
  );
}

module.exports = {
  getPaymentGateway
};
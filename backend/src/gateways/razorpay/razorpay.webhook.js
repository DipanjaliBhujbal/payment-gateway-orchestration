const RazorpayGateway =
  require("./razorpay.gateway");

function verifyRazorpayWebhook(
  rawBody,
  signature
) {
  const gateway =
    new RazorpayGateway();

  return gateway.verifyWebhookSignature(
    rawBody,
    signature
  );
}

module.exports = {
  verifyRazorpayWebhook
};
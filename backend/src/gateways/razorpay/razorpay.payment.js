const RazorpayGateway =
  require("./razorpay.gateway");

function getRazorpayPaymentGateway() {
  return new RazorpayGateway();
}

module.exports = {
  getRazorpayPaymentGateway
};
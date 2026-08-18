const Razorpay = require("razorpay");
const env = require("./env");

let razorpay = null;

function getRazorpay() {
  if (
    !env.razorpayKeyId ||
    !env.razorpayKeySecret
  ) {
    throw new Error(
      "Razorpay credentials are not configured."
    );
  }

  if (!razorpay) {
    razorpay = new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret
    });
  }

  return razorpay;
}

module.exports = {
  getRazorpay
};
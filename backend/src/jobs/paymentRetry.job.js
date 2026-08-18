const {
  retryFailedPayments
} = require("../services/retry.service");

function startPaymentRetryJob() {
  console.log("Payment retry job started.");

  return setInterval(async () => {
    try {
      const count =
        await retryFailedPayments();

      if (count > 0) {
        console.log(
          `Payment retry job processed ${count} payment(s).`
        );
      }
    } catch (error) {
      console.error(
        "Payment retry job error:",
        error.message
      );
    }
  }, 60 * 1000);
}

module.exports = {
  startPaymentRetryJob
};
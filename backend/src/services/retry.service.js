const {
  query
} = require("../config/db");

const paymentService =
  require("./payment.service");

const {
  PAYMENT_STATUS
} = require("../utils/constants");

async function retryFailedPayments() {
  const result =
    await query(
      `SELECT id, user_id
       FROM payments
       WHERE status = $1
       AND updated_at <
       NOW() - INTERVAL '5 minutes'
       LIMIT 20`,
      [
        PAYMENT_STATUS.FAILED
      ]
    );

  for (
    const payment of result.rows
  ) {
    try {
      await paymentService
        .retryPayment(
          payment.id,
          payment.user_id
        );
    } catch (error) {
      console.error(
        "Retry failed:",
        error.message
      );
    }
  }

  return result.rows.length;
}

module.exports = {
  retryFailedPayments
};
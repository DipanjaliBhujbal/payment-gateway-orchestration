const {
  query
} = require("../config/db");

async function createPayment(data) {
  const result =
    await query(
      `INSERT INTO payments
       (
         user_id,
         customer_id,
         amount,
         currency,
         gateway,
         status,
         razorpay_order_id
       )
       VALUES
       ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [
        data.userId,
        data.customerId,
        data.amount,
        data.currency,
        data.gateway,
        data.status,
        data.razorpayOrderId ||
          null
      ]
    );

  return result.rows[0];
}

async function findById(
  id,
  userId
) {
  const result =
    await query(
      `SELECT *
       FROM payments
       WHERE id = $1
       AND user_id = $2`,
      [
        id,
        userId
      ]
    );

  return result.rows[0] || null;
}

async function updateStatus(
  id,
  status,
  extra = {}
) {
  const result =
    await query(
      `UPDATE payments
       SET
         status = $2,
         razorpay_payment_id =
           COALESCE($3, razorpay_payment_id),
         failure_reason =
           COALESCE($4, failure_reason),
         updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [
        id,
        status,
        extra.razorpayPaymentId ||
          null,
        extra.failureReason ||
          null
      ]
    );

  return result.rows[0] || null;
}

async function findByRazorpayOrderId(
  orderId
) {
  const result =
    await query(
      `SELECT *
       FROM payments
       WHERE razorpay_order_id = $1`,
      [orderId]
    );

  return result.rows[0] || null;
}

module.exports = {
  createPayment,
  findById,
  updateStatus,
  findByRazorpayOrderId
};
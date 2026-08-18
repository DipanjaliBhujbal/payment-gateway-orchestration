const {
  query
} = require("../config/db");

async function createTransaction(data) {
  const result =
    await query(
      `INSERT INTO transactions
       (
         payment_id,
         user_id,
         gateway,
         gateway_transaction_id,
         status,
         amount,
         currency
       )
       VALUES
       ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [
        data.paymentId,
        data.userId,
        data.gateway,
        data.gatewayTransactionId ||
          null,
        data.status,
        data.amount,
        data.currency
      ]
    );

  return result.rows[0];
}

async function listTransactions(
  userId
) {
  const result =
    await query(
      `SELECT *
       FROM transactions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

  return result.rows;
}

async function findById(
  id,
  userId
) {
  const result =
    await query(
      `SELECT *
       FROM transactions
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
  gatewayTransactionId
) {
  const result =
    await query(
      `UPDATE transactions
       SET
         status = $2,
         gateway_transaction_id =
           COALESCE(
             $3,
             gateway_transaction_id
           ),
         updated_at = NOW()
       WHERE payment_id = $1
       RETURNING *`,
      [
        id,
        status,
        gatewayTransactionId ||
          null
      ]
    );

  return result.rows[0] || null;
}

module.exports = {
  createTransaction,
  listTransactions,
  findById,
  updateStatus
};
const {
  query
} = require("../config/db");

async function findByKey(
  userId,
  key
) {
  const result =
    await query(
      `SELECT *
       FROM idempotency_keys
       WHERE user_id = $1
       AND idempotency_key = $2`,
      [
        userId,
        key
      ]
    );

  return result.rows[0] || null;
}

async function create({
  userId,
  key,
  responseBody,
  statusCode
}) {
  const result =
    await query(
      `INSERT INTO idempotency_keys
       (
         user_id,
         idempotency_key,
         response_body,
         status_code
       )
       VALUES ($1,$2,$3,$4)
       ON CONFLICT
       (user_id,idempotency_key)
       DO NOTHING
       RETURNING *`,
      [
        userId,
        key,
        responseBody,
        statusCode
      ]
    );

  return result.rows[0] || null;
}

module.exports = {
  findByKey,
  create
};
const {
  query
} = require("../config/db");

async function createWebhook({
  eventId,
  eventType,
  payload
}) {
  const result =
    await query(
      `INSERT INTO webhooks
       (
         event_id,
         event_type,
         payload
       )
       VALUES ($1,$2,$3)
       ON CONFLICT (event_id)
       DO NOTHING
       RETURNING *`,
      [
        eventId,
        eventType,
        payload
      ]
    );

  return result.rows[0] || null;
}

async function existsByEventId(
  eventId
) {
  const result =
    await query(
      `SELECT id
       FROM webhooks
       WHERE event_id = $1`,
      [eventId]
    );

  return Boolean(
    result.rows[0]
  );
}

async function markProcessed(id) {
  const result =
    await query(
      `UPDATE webhooks
       SET
         processed = TRUE,
         processed_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id]
    );

  return result.rows[0] || null;
}

module.exports = {
  createWebhook,
  existsByEventId,
  markProcessed
};
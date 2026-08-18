const idempotencyService =
  require("../services/idempotency.service");

async function requireIdempotencyKey(
  req,
  res,
  next
) {
  const key =
    req.header("Idempotency-Key");

  if (
    !key ||
    key.trim().length < 8 ||
    key.length > 255
  ) {
    return res.status(400).json({
      success: false,
      message:
        "A valid Idempotency-Key header is required."
    });
  }

  req.idempotencyKey =
    key.trim();

  try {
    const existing =
      await idempotencyService.getByKey(
        req.user.id,
        req.idempotencyKey
      );

    if (existing) {
      return res
        .status(existing.status_code)
        .json(existing.response_body);
    }

    next();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  requireIdempotencyKey
};
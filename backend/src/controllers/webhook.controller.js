const crypto =
  require("crypto");

const env =
  require("../config/env");

const webhookService =
  require(
    "../services/webhook.service"
  );

async function handleRazorpayWebhook(
  req,
  res,
  next
) {
  try {
    const signature =
      req.headers[
        "x-razorpay-signature"
      ];

    if (
      !env.razorpayWebhookSecret
    ) {
      return res.status(500).json({
        success: false,
        message:
          "Webhook secret is not configured."
      });
    }

    const expected =
      crypto
        .createHmac(
          "sha256",
          env.razorpayWebhookSecret
        )
        .update(req.body)
        .digest("hex");

    if (
      expected !== signature
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid webhook signature."
      });
    }

    const payload =
      JSON.parse(
        req.body.toString()
      );

    const eventId =
      req.headers[
        "x-razorpay-event-id"
      ] ||
      crypto
        .createHash("sha256")
        .update(req.body)
        .digest("hex");

    const result =
      await webhookService
        .processRazorpayWebhook({
          eventId,
          eventType:
            payload.event,
          payload
        });

    return res.json({
      success: true,
      message:
        result.duplicate
          ? "Webhook already processed."
          : "Webhook processed."
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  handleRazorpayWebhook
};
const webhookModel =
  require("../models/webhook.model");

const paymentService =
  require("./payment.service");

async function processRazorpayWebhook({
  eventId,
  eventType,
  payload
}) {
  // Check whether this webhook was already processed
  const alreadyProcessed =
    await webhookModel.existsByEventId(
      eventId
    );

  if (alreadyProcessed) {
    return {
      duplicate: true,
      processed: false
    };
  }

  // Save webhook in database
  const webhook =
    await webhookModel.createWebhook({
      eventId,
      eventType,
      payload
    });

  // If another request inserted the same event
  if (!webhook) {
    return {
      duplicate: true,
      processed: false
    };
  }

  // Get Razorpay payment information
  const paymentEntity =
    payload?.payload?.payment?.entity;

  const orderId =
    paymentEntity?.order_id;

  const razorpayPaymentId =
    paymentEntity?.id;

  // Find our payment using Razorpay order ID
  if (orderId) {
    const payment =
      await paymentService.findByRazorpayOrderId(
        orderId
      );

    if (payment) {

      // Payment successful
      if (
        eventType === "payment.captured"
      ) {
        await paymentService.markPaymentSuccess({
          paymentId: payment.id,
          razorpayPaymentId
        });
      }

      // Payment failed
      if (
        eventType === "payment.failed"
      ) {
        await paymentService.markPaymentFailed({
          paymentId: payment.id,
          razorpayPaymentId,
          failureReason:
            paymentEntity?.error_description ||
            "Payment failed"
        });
      }
    }
  }

  // Mark webhook as processed
  await webhookModel.markProcessed(
    webhook.id
  );

  return {
    duplicate: false,
    processed: true
  };
}

module.exports = {
  processRazorpayWebhook
};
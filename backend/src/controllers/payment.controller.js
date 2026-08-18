const paymentService =
  require("../services/payment.service");

const idempotencyService =
  require(
    "../services/idempotency.service"
  );

async function createPayment(
  req,
  res,
  next
) {
  console.log("=================================");
  console.log("PAYMENT CONTROLLER CALLED");
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("Body:", req.body);
  console.log("User:", req.user);
  console.log("Validated Body:", req.validatedBody);

  try {
    const result =
      await paymentService.createPayment({
        userId:
          req.user.id,

        ...req.validatedBody
      });

    console.log(
      "PAYMENT SERVICE COMPLETED"
    );

    const responseBody = {
      success: true,
      message:
        "Payment created successfully.",
      data: result
    };

    await idempotencyService.save({
      userId:
        req.user.id,

      key:
        req.idempotencyKey,

      responseBody,

      statusCode: 201
    });

    return res
      .status(201)
      .json(responseBody);

  } catch (error) {
    console.error(
      "CREATE PAYMENT ERROR:",
      error
    );

    next(error);
  }
}

async function getPayment(
  req,
  res,
  next
) {
  try {
    const payment =
      await paymentService.getPayment(
        req.params.id,
        req.user.id
      );

    return res.json({
      success: true,
      message:
        "Payment fetched successfully.",
      data: payment
    });

  } catch (error) {
    next(error);
  }
}

async function retryPayment(
  req,
  res,
  next
) {
  try {
    const result =
      await paymentService.retryPayment(
        req.params.id,
        req.user.id
      );

    return res.json({
      success: true,
      message:
        "Payment retry initiated.",
      data: result
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  createPayment,
  getPayment,
  retryPayment
};
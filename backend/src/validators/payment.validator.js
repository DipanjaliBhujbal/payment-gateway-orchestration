function validateCreatePayment(body) {
  const errors = [];

  const amount =
    Number(body.amount);

  const currency =
    String(
      body.currency || "INR"
    ).toUpperCase();

  const customerId =
    String(
      body.customerId || ""
    ).trim();

  if (
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    errors.push(
      "Amount must be greater than 0."
    );
  }

  if (
    !["INR", "USD"].includes(
      currency
    )
  ) {
    errors.push(
      "Currency must be INR or USD."
    );
  }

  if (
    !customerId ||
    customerId.length > 100
  ) {
    errors.push(
      "Valid customerId is required."
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    value: {
      amount,
      currency,
      customerId
    }
  };
}

module.exports = {
  validateCreatePayment
};
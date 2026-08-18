function validateTransactionId(body) {
  const id =
    String(body.id || "")
      .trim();

  return {
    valid: Boolean(id),

    errors: id
      ? []
      : ["Transaction id is required."],

    value: {
      id
    }
  };
}

module.exports = {
  validateTransactionId
};
function validate(schema) {
  return (req, res, next) => {
    const result =
      schema(req.body);

    if (!result.valid) {
      return res.status(400).json({
        success: false,
        message:
          "Validation failed.",
        details:
          result.errors
      });
    }

    req.validatedBody =
      result.value;

    next();
  };
}

module.exports = {
  validate
};
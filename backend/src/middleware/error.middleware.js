const { failure } =
  require("../utils/response");

function notFoundHandler(req, res) {
  return failure(
    res,
    `Route not found: ${req.method} ${req.originalUrl}`,
    404
  );
}

function errorHandler(
  error,
  req,
  res,
  next
) {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  return failure(
    res,
    error.message ||
      "Internal server error.",
    error.statusCode || 500
  );
}

module.exports = {
  notFoundHandler,
  errorHandler
};
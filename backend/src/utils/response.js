function success(
  res,
  data = null,
  message = "Success",
  statusCode = 200
) {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
}

function failure(
  res,
  message = "Request failed",
  statusCode = 500,
  details
) {
  const response = {
    success: false,
    message
  };

  if (details !== undefined) {
    response.details = details;
  }

  return res.status(statusCode).json(response);
}

module.exports = {
  success,
  failure
};
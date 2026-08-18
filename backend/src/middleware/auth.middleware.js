const { verifyToken } = require("../utils/jwt");
const { failure } = require("../utils/response");

function authenticate(req, res, next) {
  const authHeader =
    req.headers.authorization;

  if (
    !authHeader ||
    !authHeader.startsWith("Bearer ")
  ) {
    return failure(
      res,
      "Authentication token is required.",
      401
    );
  }

  const token =
    authHeader.substring(7);

  try {
    const decoded =
      verifyToken(token);

    req.user = decoded;

    next();
  } catch (error) {
    return failure(
      res,
      "Invalid or expired token.",
      401
    );
  }
}

module.exports = {
  authenticate
};
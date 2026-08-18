const authService =
  require("../services/auth.service");

const {
  success
} = require("../utils/response");

async function register(
  req,
  res,
  next
) {
  try {
    const result =
      await authService.register(
        req.validatedBody
      );

    return success(
      res,
      result,
      "Registration successful.",
      201
    );
  } catch (error) {
    next(error);
  }
}

async function login(
  req,
  res,
  next
) {
  try {
    const result =
      await authService.login(
        req.validatedBody
      );

    return success(
      res,
      result,
      "Login successful."
    );
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login
};
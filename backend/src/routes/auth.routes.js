const express =
  require("express");

const authController =
  require(
    "../controllers/auth.controller"
  );

const {
  validate
} = require(
  "../middleware/validation.middleware"
);

const {
  validateRegister,
  validateLogin
} = require(
  "../validators/auth.validator"
);

const router =
  express.Router();

router.post(
  "/register",
  validate(validateRegister),
  authController.register
);

router.post(
  "/login",
  validate(validateLogin),
  authController.login
);

module.exports = router;
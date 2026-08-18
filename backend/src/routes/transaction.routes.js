const express =
  require("express");

const transactionController =
  require(
    "../controllers/transaction.controller"
  );

const {
  authenticate
} = require(
  "../middleware/auth.middleware"
);

const router =
  express.Router();

router.use(authenticate);

router.get(
  "/",
  transactionController.getTransactions
);

router.get(
  "/:id",
  transactionController.getTransaction
);

module.exports = router;
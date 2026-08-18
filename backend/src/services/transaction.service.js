const transactionModel =
  require("../models/transaction.model");

async function list(userId) {
  return transactionModel
    .listTransactions(userId);
}

async function getById(
  id,
  userId
) {
  const transaction =
    await transactionModel.findById(
      id,
      userId
    );

  if (!transaction) {
    const error =
      new Error(
        "Transaction not found."
      );

    error.statusCode = 404;

    throw error;
  }

  return transaction;
}

module.exports = {
  list,
  getById
};
const transactionService =
  require(
    "../services/transaction.service"
  );

async function getTransactions(
  req,
  res,
  next
) {
  try {
    const transactions =
      await transactionService.list(
        req.user.id
      );

    return res.json({
      success: true,
      message:
        "Transactions fetched successfully.",
      data: transactions
    });

  } catch (error) {
    next(error);
  }
}

async function getTransaction(
  req,
  res,
  next
) {
  try {
    const transaction =
      await transactionService.getById(
        req.params.id,
        req.user.id
      );

    return res.json({
      success: true,
      message:
        "Transaction fetched successfully.",
      data: transaction
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTransactions,
  getTransaction
};
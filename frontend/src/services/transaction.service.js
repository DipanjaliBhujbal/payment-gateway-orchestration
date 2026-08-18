import api from "./api";

export async function getTransactions() {
  const response = await api.get(
    "/transactions"
  );

  return response.data;
}

export async function getTransactionById(id) {
  const response = await api.get(
    `/transactions/${id}`
  );

  return response.data;
}
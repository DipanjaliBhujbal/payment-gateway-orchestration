import api from "./api";

export async function createPayment(paymentData) {
  const idempotencyKey =
    `payment-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 10)}`;

  const response = await api.post(
    "/payments",
    paymentData,
    {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    }
  );

  return response.data;
}

export async function getPaymentById(id) {
  const response = await api.get(
    `/payments/${id}`
  );

  return response.data;
}

export async function retryPayment(id) {
  const response = await api.post(
    `/payments/${id}/retry`
  );

  return response.data;
}
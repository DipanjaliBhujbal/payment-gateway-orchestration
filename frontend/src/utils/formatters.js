export function formatCurrency(
  amount,
  currency = "INR"
) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(Number(amount || 0));
}

export function formatDate(date) {
  if (!date) {
    return "N/A";
  }

  return new Date(date).toLocaleString(
    "en-IN"
  );
}
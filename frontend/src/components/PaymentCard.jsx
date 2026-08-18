export default function PaymentCard({
  transaction,
}) {
  return (
    <div className="card payment-card">
      <h3>Payment</h3>

      <p>
        <strong>Transaction:</strong>{" "}
        {transaction?.id || "N/A"}
      </p>

      <p>
        <strong>Amount:</strong>{" "}
        ₹{transaction?.amount || 0}
      </p>

      <p>
        <strong>Gateway:</strong>{" "}
        {transaction?.gateway || "Razorpay"}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {transaction?.status || "PENDING"}
      </p>
    </div>
  );
}
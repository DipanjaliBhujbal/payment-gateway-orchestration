export default function TransactionStatus({
  status,
}) {
  const normalizedStatus = status
    ?.toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <span
      className={`status status-${normalizedStatus}`}
    >
      {status || "UNKNOWN"}
    </span>
  );
}
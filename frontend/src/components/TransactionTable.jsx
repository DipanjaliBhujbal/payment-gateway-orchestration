import { Link } from "react-router-dom";
import TransactionStatus from "./TransactionStatus";

export default function TransactionTable({
  transactions = [],
}) {
  return (
    <div className="card">
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Gateway</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.id}</td>

                  <td>
                    ₹{transaction.amount}
                  </td>

                  <td>
                    {transaction.gateway}
                  </td>

                  <td>
                    <TransactionStatus
                      status={transaction.status}
                    />
                  </td>

                  <td>
                    <Link
                      className="link"
                      to={`/transactions/${transaction.id}`}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
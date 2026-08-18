import { useEffect, useState } from "react";
import {
  Link,
  useParams,
} from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TransactionStatus from "../components/TransactionStatus";
import Loading from "../components/Loading";

import {
  getTransactionById,
} from "../services/transaction.service";

import {
  retryPayment,
} from "../services/payment.service";

export default function TransactionDetails() {
  const { id } = useParams();

  const [transaction, setTransaction] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [retrying, setRetrying] =
    useState(false);

  useEffect(() => {
    loadTransaction();
  }, [id]);

  const loadTransaction = async () => {
    try {
      const response =
        await getTransactionById(id);

      setTransaction(
        response.data || response
      );
    } catch (error) {
      console.error(
        "Unable to load transaction:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = async () => {
    setRetrying(true);

    try {
      await retryPayment(id);

      alert("Payment retry initiated.");

      await loadTransaction();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Payment retry failed."
      );
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-section">
        <Navbar />

        <main className="content">
          <Link
            className="link"
            to="/transactions"
          >
            ← Back to Transactions
          </Link>

          <h1>Transaction Details</h1>

          {loading ? (
            <Loading />
          ) : !transaction ? (
            <div className="card">
              Transaction not found.
            </div>
          ) : (
            <div className="card details-card">
              <div className="detail-row">
                <strong>
                  Transaction ID
                </strong>

                <span>{transaction.id}</span>
              </div>

              <div className="detail-row">
                <strong>Amount</strong>

                <span>
                  ₹{transaction.amount}
                </span>
              </div>

              <div className="detail-row">
                <strong>Currency</strong>

                <span>
                  {transaction.currency ||
                    "INR"}
                </span>
              </div>

              <div className="detail-row">
                <strong>Gateway</strong>

                <span>
                  {transaction.gateway ||
                    "Razorpay"}
                </span>
              </div>

              <div className="detail-row">
                <strong>Status</strong>

                <TransactionStatus
                  status={transaction.status}
                />
              </div>

              {transaction.status ===
                "FAILED" && (
                <button
                  className="btn btn-primary"
                  onClick={handleRetry}
                  disabled={retrying}
                >
                  {retrying
                    ? "Retrying..."
                    : "Retry Payment"}
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
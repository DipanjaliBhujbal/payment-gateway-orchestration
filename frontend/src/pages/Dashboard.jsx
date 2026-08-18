import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";
import TransactionTable from "../components/TransactionTable";

import { getTransactions } from "../services/transaction.service";

export default function Dashboard() {
  const [transactions, setTransactions] =
    useState([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const response =
        await getTransactions();

      const data =
        response.data || response;

      setTransactions(
        Array.isArray(data) ? data : []
      );
    } catch (error) {
      console.error(
        "Unable to load transactions:",
        error
      );
    }
  };

  const successfulPayments =
    transactions.filter(
      (transaction) =>
        transaction.status === "SUCCESS"
    ).length;

  const failedPayments =
    transactions.filter(
      (transaction) =>
        transaction.status === "FAILED"
    ).length;

  const totalAmount =
    transactions.reduce(
      (total, transaction) =>
        total +
        Number(transaction.amount || 0),
      0
    );

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-section">
        <Navbar />

        <main className="content">
          <h1>Dashboard</h1>

          <div className="dashboard-grid">
            <DashboardCard
              title="Total Transactions"
              value={transactions.length}
            />

            <DashboardCard
              title="Successful Payments"
              value={successfulPayments}
            />

            <DashboardCard
              title="Failed Payments"
              value={failedPayments}
            />

            <DashboardCard
              title="Total Amount"
              value={`₹${totalAmount}`}
            />
          </div>

          <TransactionTable
            transactions={transactions.slice(0, 5)}
          />
        </main>
      </div>
    </div>
  );
}
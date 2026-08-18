import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TransactionTable from "../components/TransactionTable";
import Loading from "../components/Loading";

import { getTransactions } from "../services/transaction.service";

export default function Transactions() {
  const [transactions, setTransactions] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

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
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-section">
        <Navbar />

        <main className="content">
          <h1>Transactions</h1>

          {loading ? (
            <Loading />
          ) : (
            <TransactionTable
              transactions={transactions}
            />
          )}
        </main>
      </div>
    </div>
  );
}
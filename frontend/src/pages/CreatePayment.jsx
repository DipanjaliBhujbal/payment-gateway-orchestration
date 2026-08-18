import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PaymentForm from "../components/PaymentForm";

import { createPayment } from "../services/payment.service";

export default function CreatePayment() {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const handlePayment = async (
    paymentData
  ) => {
    setLoading(true);

    try {
      const response =
        await createPayment(paymentData);

      const transaction =
        response.data || response;

      alert("Payment created successfully.");

      if (transaction.id) {
        navigate(
          `/transactions/${transaction.id}`
        );
      } else {
        navigate("/transactions");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Payment creation failed."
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
          <PaymentForm
            onSubmit={handlePayment}
            loading={loading}
          />
        </main>
      </div>
    </div>
  );
}
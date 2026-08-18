import { useState } from "react";

export default function PaymentForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    amount: "",
    currency: "INR",
    customerId: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.amount || !formData.customerId) {
      alert("Please enter amount and customer ID.");
      return;
    }

    onSubmit(formData);
  };

  return (
    <form
      className="card payment-form"
      onSubmit={handleSubmit}
    >
      <h2>Create Payment</h2>

      <div className="form-group">
        <label>Amount</label>

        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Enter amount"
          min="1"
          required
        />
      </div>

      <div className="form-group">
        <label>Currency</label>

        <select
          name="currency"
          value={formData.currency}
          onChange={handleChange}
        >
          <option value="INR">INR</option>
          <option value="USD">USD</option>
        </select>
      </div>

      <div className="form-group">
        <label>Customer ID</label>

        <input
          type="text"
          name="customerId"
          value={formData.customerId}
          onChange={handleChange}
          placeholder="CUST001"
          required
        />
      </div>

      <button
        className="btn btn-primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Processing..." : "Create Payment"}
      </button>
    </form>
  );
}
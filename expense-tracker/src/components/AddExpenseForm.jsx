/* eslint-disable react/prop-types */
import { useState } from "react";

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Health", "Other"];
const METHODS = ["Cash", "UPI", "Card", "NetBanking", "Other"];

export default function AddExpenseForm({ onCancel, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    paymentMethod: "",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.amount ||
      !form.category ||
      !form.date ||
      !form.paymentMethod
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      paymentMethod: form.paymentMethod,
      notes: form.notes.trim(),
    };

    setSubmitting(true);
    try {
      await onSubmit(payload);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ marginTop: 16 }}>
      <h2 style={{ marginBottom: 12 }}>Add Expense</h2>

      <form className="form" onSubmit={handleSubmit}>
        {/* Row 1 */}
        <div className="row">
          <div>
            <label>Title*</label>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Enter title"
            />
          </div>

          <div>
            <label>Amount (₹)*</label>
            <input
              type="number"
              step="0.01"
              value={form.amount}
              onChange={(e) => update("amount", e.target.value)}
              placeholder="e.g. 1200"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="row">
          <div>
            <label>Category*</label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="">--Select--</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Date*</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="row">
          <div>
            <label>Payment Method*</label>
            <select
              value={form.paymentMethod}
              onChange={(e) => update("paymentMethod", e.target.value)}
            >
              <option value="">--Select--</option>
              {METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label>Notes</label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Optional notes..."
          />
        </div>

        {/* Actions */}
        <div className="actions">
          <button
            className={`btn btn-primary`}
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save"}
          </button>

          <button
            className="btn btn-ghost"
            type="button"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
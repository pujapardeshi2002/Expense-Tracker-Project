/* eslint-disable react/prop-types */
function formatINR(n) {
  const num = Number(n || 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(num);
}

export default function ExpensesList({
  expenses,
  loading,
  onRefresh,
  onDelete,
  onEdit,
}) {
  return (
    <div>
      <div className="list-header">
        <h2>All Expenses</h2>

        <button
          className={`btn ${loading ? "btn-disabled" : "btn-primary"}`}
          onClick={onRefresh}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "↻ Refresh"}
        </button>
      </div>

      {/* Loading State */}
      {loading && expenses.length === 0 && (
        <p className="empty-text">Loading...</p>
      )}

      {/* Empty State */}
      {!loading && expenses.length === 0 && (
        <p className="empty-text">No expenses yet. Click “Add Expense”.</p>
      )}

      {/* Table */}
      {expenses.length > 0 && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Notes</th>
                <th style={{ width: 160 }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((e) => (
                <tr key={e.expenseId}>
                  <td>{e.title}</td>
                  <td>{formatINR(e.amount)}</td>
                  <td>{e.category}</td>
                  <td>{e.date}</td>
                  <td>{e.paymentMethod}</td>
                  <td>{e.notes}</td>

                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-small btn-ghost"
                        onClick={() => onEdit(e)}
                      >
                        ✏ Edit
                      </button>

                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => onDelete(e.expenseId)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="total-count">
            Total: {expenses.length} item(s)
          </p>
        </div>
      )}
    </div>
  );
}
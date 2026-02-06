import { useEffect, useState } from 'react';
import { api } from './services/api';
import ExpensesList from './components/ExpenseList';
import AddExpenseForm from './components/AddExpenseForm';
import UpdateExpenseForm from './components/UpdateExpenseModel';
import './App.css';

function App() {
  const [page, setPage] = useState('list'); // 'list' | 'add' | 'edit'
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [selectedExpense, setSelectedExpense] = useState(null);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    // auto-clear message after 3 seconds
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const refreshExpenses = async () => {
    setLoading(true);
    try {
      const data = await api.getExpenses();
      // Your backend returns: { count, expenses: [...] }
      setExpenses(data.expenses || []);
    } catch (err) {
      showMessage('error', err.message || 'Failed to fetch expenses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshExpenses();
  }, []);

  const handleAdd = async (expensePayload) => {
    try {
      await api.createExpense(expensePayload);
      showMessage('success', 'Expense created');
      await refreshExpenses();
      setPage('list');
    } catch (err) {
      showMessage('error', err.message || 'Create failed');
    }
  };

  const handleDelete = async (expenseId) => {
    if (!confirm('Delete this expense?')) return;
    try {
      await api.deleteExpense(expenseId);
      showMessage('success', 'Expense deleted');
      await refreshExpenses();
    } catch (err) {
      showMessage('error', err.message || 'Delete failed');
    }
  };

  const handleEditOpen = (expense) => {
    setSelectedExpense(expense);
    setPage('edit');
  };

  const handleUpdate = async (expenseId, expensePayload) => {
    try {
      await api.updateExpense(expenseId, expensePayload);
      showMessage('success', 'Expense updated');
      await refreshExpenses();
      setPage('list');
      setSelectedExpense(null);
    } catch (err) {
      showMessage('error', err.message || 'Update failed');
    }
  };

  return (
    <div className="app">
      <header className="app-header card">
        <div className="brand">
          <div className="logo">₹</div>
          <h1>Expense Tracker</h1>
        </div>

        <nav className="nav">
          <button
            className={`btn ${page === 'list' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setPage('list')}
          >
            All Expenses
          </button>
          <button
            className={`btn ${page === 'add' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setPage('add')}
          >
            Add Expense
          </button>
        </nav>
      </header>

      {message.text && (
        <div className={`alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      <main className="content">
        {page === 'list' && (
          <div className="card">
            <ExpensesList
              expenses={expenses}
              loading={loading}
              onRefresh={refreshExpenses}
              onDelete={handleDelete}
              onEdit={handleEditOpen}
            />
          </div>
        )}

        {page === 'add' && (
          <div className="card">
            <AddExpenseForm onCancel={() => setPage('list')} onSubmit={handleAdd} />
          </div>
        )}

        {page === 'edit' && selectedExpense && (
          <div className="card">
            <UpdateExpenseForm
              expense={selectedExpense}
              onCancel={() => {
                setSelectedExpense(null);
                setPage('list');
              }}
              onSubmit={(payload) => handleUpdate(selectedExpense.expenseId, payload)}
            />
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Built by Puja · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;

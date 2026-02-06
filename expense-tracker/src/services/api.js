const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Helper to handle fetch + JSON response + errors
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  // Try parsing response as JSON; if not JSON, throw text
  let data;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    // Not JSON
    data = { message: text || res.statusText };
  }

  if (!res.ok) {
    const msg = data?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

export const api = {
  getExpenses: () => request('/expenses', { method: 'GET' }),

  createExpense: (payload) =>
    request('/expenses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateExpense: (expenseId, payload) =>
    request(`/expenses/${expenseId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteExpense: (expenseId) =>
    request(`/expenses/${expenseId}`, { method: 'DELETE' }),
};
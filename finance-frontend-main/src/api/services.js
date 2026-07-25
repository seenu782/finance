import client from './client'

// ---- Auth ----
export const signup = (data) => client.post('/auth/signup', data)
export const login = (data) => client.post('/auth/login', data)

// ---- Transactions ----
export const getTransactions = (params) => client.get('/transactions', { params })
export const createTransaction = (data) => client.post('/transactions', data)
export const updateTransaction = (id, data) => client.put(`/transactions/${id}`, data)
export const deleteTransaction = (id) => client.delete(`/transactions/${id}`)

// ---- Budgets ----
export const getBudgets = (month, year) => client.get('/budgets', { params: { month, year } })
export const createBudget = (data) => client.post('/budgets', data)
export const updateBudget = (id, data) => client.put(`/budgets/${id}`, data)
export const deleteBudget = (id) => client.delete(`/budgets/${id}`)

// ---- Dashboard ----
export const getDashboardSummary = (month, year) =>
  client.get('/dashboard/summary', { params: { month, year } })

// ---- Export ----
export const exportCsv = (month, year) =>
  client.get('/export/csv', { params: { month, year }, responseType: 'blob' })

export const exportPdf = (month, year) =>
  client.get('/export/pdf', { params: { month, year }, responseType: 'blob' })

export const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

import React, { useEffect, useState } from 'react'
import * as api from '../api/services'

const EMPTY_FORM = { type: 'EXPENSE', category: '', amount: '', date: '', description: '' }

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const load = () => {
    setLoading(true)
    api.getTransactions()
      .then((res) => setTransactions(res.data))
      .catch(() => setError('Failed to load transactions'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreateForm = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setShowForm(true)
  }

  const openEditForm = (t) => {
    setForm({ type: t.type, category: t.category, amount: t.amount, date: t.date, description: t.description || '' })
    setEditingId(t.id)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const payload = { ...form, amount: Number(form.amount) }
    try {
      if (editingId) {
        await api.updateTransaction(editingId, payload)
      } else {
        await api.createTransaction(payload)
      }
      setShowForm(false)
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save transaction')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return
    try {
      await api.deleteTransaction(id)
      load()
    } catch {
      setError('Failed to delete transaction')
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Transactions</h1>
        <button
          onClick={openCreateForm}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-md"
        >
          + Add Transaction
        </button>
      </div>

      {error && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-md mb-4">{error}</div>}

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
          <h2 className="font-semibold text-slate-700 mb-4">{editingId ? 'Edit Transaction' : 'New Transaction'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
            <input
              type="text" placeholder="Category" required value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
            <input
              type="number" step="0.01" placeholder="Amount" required value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
            <input
              type="date" required value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
            <input
              type="text" placeholder="Description (optional)" value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
            <div className="md:col-span-5 flex gap-2 justify-end">
              <button type="button" onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm rounded-md text-slate-600 hover:bg-slate-100">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-sm rounded-md bg-brand-600 hover:bg-brand-700 text-white">
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 text-slate-500 text-sm">Loading...</div>
        ) : transactions.length === 0 ? (
          <div className="p-6 text-slate-400 text-sm text-center">No transactions yet. Add your first one above.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Category</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Description</th>
                <th className="px-4 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-t border-slate-100">
                  <td className="px-4 py-2">{t.date}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      t.type === 'INCOME' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="px-4 py-2">{t.category}</td>
                  <td className="px-4 py-2 font-medium">${Number(t.amount).toFixed(2)}</td>
                  <td className="px-4 py-2 text-slate-500">{t.description}</td>
                  <td className="px-4 py-2 text-right space-x-2">
                    <button onClick={() => openEditForm(t)} className="text-brand-600 hover:underline text-xs">Edit</button>
                    <button onClick={() => handleDelete(t.id)} className="text-red-600 hover:underline text-xs">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import * as api from '../api/services'
import MonthYearPicker from '../components/MonthYearPicker.jsx'

const EMPTY_FORM = { category: '', monthlyLimit: '' }

export default function Budgets() {
  const now = new Date()
  const [period, setPeriod] = useState({ month: now.getMonth() + 1, year: now.getFullYear() })
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const load = () => {
    setLoading(true)
    api.getBudgets(period.month, period.year)
      .then((res) => setBudgets(res.data))
      .catch(() => setError('Failed to load budgets'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [period])

  const openCreateForm = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setShowForm(true)
  }

  const openEditForm = (b) => {
    setForm({ category: b.category, monthlyLimit: b.monthlyLimit })
    setEditingId(b.id)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const payload = {
      category: form.category,
      monthlyLimit: Number(form.monthlyLimit),
      month: period.month,
      year: period.year
    }
    try {
      if (editingId) {
        await api.updateBudget(editingId, payload)
      } else {
        await api.createBudget(payload)
      }
      setShowForm(false)
      load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save budget')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this budget?')) return
    try {
      await api.deleteBudget(id)
      load()
    } catch {
      setError('Failed to delete budget')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Budgets</h1>
        <div className="flex items-center gap-3">
          <MonthYearPicker month={period.month} year={period.year} onChange={setPeriod} />
          <button
            onClick={openCreateForm}
            className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-md"
          >
            + Add Budget
          </button>
        </div>
      </div>

      {error && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-md mb-4">{error}</div>}

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
          <h2 className="font-semibold text-slate-700 mb-4">{editingId ? 'Edit Budget' : 'New Budget'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text" placeholder="Category" required value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
            <input
              type="number" step="0.01" placeholder="Monthly Limit" required value={form.monthlyLimit}
              onChange={(e) => setForm({ ...form, monthlyLimit: e.target.value })}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
            <div className="flex gap-2 justify-end">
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

      {loading ? (
        <div className="text-slate-500 text-sm">Loading...</div>
      ) : budgets.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 text-slate-400 text-sm text-center">
          No budgets set for this month yet.
        </div>
      ) : (
        <div className="space-y-3">
          {budgets.map((b) => (
            <div key={b.id} className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="font-medium text-slate-800">{b.category}</span>
                  {b.overBudget && (
                    <span className="ml-2 bg-red-50 text-red-600 text-xs font-medium px-2 py-0.5 rounded-full">
                      Over budget!
                    </span>
                  )}
                </div>
                <div className="space-x-2">
                  <button onClick={() => openEditForm(b)} className="text-brand-600 hover:underline text-xs">Edit</button>
                  <button onClick={() => handleDelete(b.id)} className="text-red-600 hover:underline text-xs">Delete</button>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 mb-1">
                <div
                  className={`h-2.5 rounded-full ${b.overBudget ? 'bg-red-500' : 'bg-brand-500'}`}
                  style={{ width: `${Math.min(b.percentUsed, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Spent: ${Number(b.spent).toFixed(2)} of ${Number(b.monthlyLimit).toFixed(2)}</span>
                <span>{b.percentUsed.toFixed(0)}% used</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

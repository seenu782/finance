import React, { useEffect, useState } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts'
import * as api from '../api/services'
import MonthYearPicker from '../components/MonthYearPicker.jsx'

const COLORS = ['#4f46e5', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6']

export default function Dashboard() {
  const now = new Date()
  const [period, setPeriod] = useState({ month: now.getMonth() + 1, year: now.getFullYear() })
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    api.getDashboardSummary(period.month, period.year)
      .then((res) => { if (active) setSummary(res.data) })
      .catch(() => { if (active) setError('Failed to load dashboard data') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [period])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <MonthYearPicker month={period.month} year={period.year} onChange={setPeriod} />
      </div>

      {error && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-md mb-4">{error}</div>}
      {loading && <div className="text-slate-500">Loading...</div>}

      {summary && !loading && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <StatCard label="Total Income" value={summary.totalIncome} color="text-emerald-600" />
            <StatCard label="Total Expense" value={summary.totalExpense} color="text-red-600" />
            <StatCard
              label="Net Balance"
              value={summary.balance}
              color={summary.balance >= 0 ? 'text-emerald-600' : 'text-red-600'}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="font-semibold text-slate-700 mb-4">Expenses by Category</h2>
              {summary.expenseByCategory.length === 0 ? (
                <EmptyState text="No expenses recorded for this month" />
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={summary.expenseByCategory}
                      dataKey="total"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label={(entry) => entry.category}
                    >
                      {summary.expenseByCategory.map((_, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="font-semibold text-slate-700 mb-4">Income vs Expense by Category</h2>
              {summary.expenseByCategory.length === 0 && summary.incomeByCategory.length === 0 ? (
                <EmptyState text="No transactions recorded for this month" />
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={mergeCategories(summary.incomeByCategory, summary.expenseByCategory)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="income" fill="#10b981" name="Income" />
                    <Bar dataKey="expense" fill="#ef4444" name="Expense" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function mergeCategories(income, expense) {
  const map = new Map()
  income.forEach((i) => map.set(i.category, { category: i.category, income: i.total, expense: 0 }))
  expense.forEach((e) => {
    const existing = map.get(e.category)
    if (existing) existing.expense = e.total
    else map.set(e.category, { category: e.category, income: 0, expense: e.total })
  })
  return Array.from(map.values())
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <p className="text-sm text-slate-500 mb-1">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>${Number(value).toFixed(2)}</p>
    </div>
  )
}

function EmptyState({ text }) {
  return <div className="flex items-center justify-center h-[280px] text-slate-400 text-sm">{text}</div>
}

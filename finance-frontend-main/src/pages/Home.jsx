import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">Personal Finance Tracker</h1>
      <p className="text-slate-500 mb-8">
        Track income and expenses, set monthly budgets, visualize your spending, and export reports —
        all in one place.
      </p>
      {user ? (
        <Link to="/dashboard" className="bg-brand-600 hover:bg-brand-700 text-white font-medium px-6 py-3 rounded-md">
          Go to Dashboard
        </Link>
      ) : (
        <div className="flex gap-3 justify-center">
          <Link to="/signup" className="bg-brand-600 hover:bg-brand-700 text-white font-medium px-6 py-3 rounded-md">
            Get Started
          </Link>
          <Link to="/login" className="bg-white border border-slate-300 text-slate-700 font-medium px-6 py-3 rounded-md">
            Log In
          </Link>
        </div>
      )}
    </div>
  )
}

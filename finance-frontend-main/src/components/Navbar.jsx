import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const linkClass = 'px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700'

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        <Link to="/" className="font-bold text-brand-600 text-lg">💰 FinTrack</Link>

        {user ? (
          <div className="flex items-center gap-1">
            <Link to="/dashboard" className={linkClass}>Dashboard</Link>
            <Link to="/transactions" className={linkClass}>Transactions</Link>
            <Link to="/budgets" className={linkClass}>Budgets</Link>
            <Link to="/export" className={linkClass}>Export</Link>
            <span className="text-sm text-slate-500 ml-2">Hi, {user.username}</span>
            <button
              onClick={handleLogout}
              className="ml-2 px-3 py-2 rounded-md text-sm font-medium bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            <Link to="/login" className={linkClass}>Login</Link>
            <Link to="/signup" className={linkClass}>Sign Up</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

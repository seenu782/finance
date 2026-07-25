import React, { createContext, useContext, useEffect, useState } from 'react'
import * as api from '../api/services'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    if (storedUser && token) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    const res = await api.login({ username, password })
    const { token, username: u, email } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify({ username: u, email }))
    setUser({ username: u, email })
  }

  const signup = async (username, email, password) => {
    const res = await api.signup({ username, email, password })
    const { token, username: u, email: e } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify({ username: u, email: e }))
    setUser({ username: u, email: e })
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

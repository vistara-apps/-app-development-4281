import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading user data
    const savedUser = localStorage.getItem('scoresphere_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Mock login
    const mockUser = {
      userId: '1',
      username: email.split('@')[0],
      email,
      subscriptionStatus: 'free',
      favoriteTeams: [],
      notifications: true
    }
    setUser(mockUser)
    localStorage.setItem('scoresphere_user', JSON.stringify(mockUser))
    return Promise.resolve(mockUser)
  }

  const signup = (email, password, username) => {
    // Mock signup
    const mockUser = {
      userId: Date.now().toString(),
      username,
      email,
      subscriptionStatus: 'free',
      favoriteTeams: [],
      notifications: true
    }
    setUser(mockUser)
    localStorage.setItem('scoresphere_user', JSON.stringify(mockUser))
    return Promise.resolve(mockUser)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('scoresphere_user')
  }

  const updateSubscription = (status) => {
    const updatedUser = { ...user, subscriptionStatus: status }
    setUser(updatedUser)
    localStorage.setItem('scoresphere_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateSubscription,
    isPremium: user?.subscriptionStatus === 'premium'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
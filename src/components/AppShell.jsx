import React from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { useAuth } from '../contexts/AuthContext'

export const AppShell = ({ children, currentView, onViewChange }) => {
  const { user } = useAuth()

  if (!user && currentView !== 'login') {
    onViewChange('login')
    return null
  }

  if (currentView === 'login') {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
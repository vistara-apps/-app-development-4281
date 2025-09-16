import React from 'react'
import { Bell, Search } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export const Header = () => {
  const { user, logout } = useAuth()

  return (
    <header className="bg-surface border-b border-surface px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search teams, matches..."
              className="bg-bg border border-surface rounded-lg pl-10 pr-4 py-2 text-textPrimary placeholder-textSecondary focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-textSecondary hover:text-textPrimary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>
          
          <button
            onClick={logout}
            className="text-textSecondary hover:text-textPrimary transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
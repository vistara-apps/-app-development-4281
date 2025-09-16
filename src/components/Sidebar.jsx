import React from 'react'
import { Home, Trophy, Users, Settings, Crown } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export const Sidebar = ({ currentView, onViewChange }) => {
  const { user, isPremium } = useAuth()

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'leagues', label: 'Leagues', icon: Trophy },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'profile', label: 'Profile', icon: Settings },
  ]

  return (
    <div className="w-64 bg-surface border-r border-surface flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-textPrimary">ScoreSphere</span>
        </div>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-150 ${
                    isActive 
                      ? 'bg-primary text-white' 
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surface'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4">
        {!isPremium && (
          <div className="bg-gradient-to-r from-accent to-primary p-4 rounded-lg text-white">
            <div className="flex items-center space-x-2 mb-2">
              <Crown className="w-5 h-5" />
              <span className="font-semibold">Go Premium</span>
            </div>
            <p className="text-sm opacity-90 mb-3">
              Get advanced analytics and ad-free experience
            </p>
            <button className="w-full bg-white text-primary py-2 px-4 rounded-md font-medium hover:bg-gray-100 transition-colors">
              Upgrade Now
            </button>
          </div>
        )}
        
        <div className="mt-4 p-3 border border-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-white">
                {user?.username?.[0]?.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-textPrimary">{user?.username}</p>
              <p className="text-xs text-textSecondary">
                {isPremium ? 'Premium' : 'Free'} Member
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
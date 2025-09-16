import React, { useState } from 'react'
import { Crown, Bell, Heart, Settings } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export const Profile = () => {
  const { user, isPremium, updateSubscription } = useAuth()
  const [showSubscription, setShowSubscription] = useState(false)

  const handleUpgrade = () => {
    // Mock subscription upgrade
    updateSubscription('premium')
    setShowSubscription(false)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Profile</h1>
        <p className="text-textSecondary">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Account Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Username</label>
                <input
                  type="text"
                  value={user?.username || ''}
                  className="w-full bg-bg border border-surface rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Email</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  className="w-full bg-bg border border-surface rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary"
                  readOnly
                />
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bell className="w-5 h-5 text-textSecondary" />
                  <div>
                    <p className="font-medium text-textPrimary">Push Notifications</p>
                    <p className="text-sm text-textSecondary">Get notified about match updates</p>
                  </div>
                </div>
                <button className="bg-primary w-12 h-6 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Heart className="w-5 h-5 text-textSecondary" />
                  <div>
                    <p className="font-medium text-textPrimary">Email Updates</p>
                    <p className="text-sm text-textSecondary">Weekly digest of your favorite teams</p>
                  </div>
                </div>
                <button className="bg-surface w-12 h-6 rounded-full relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">
                  {user?.username?.[0]?.toUpperCase()}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-textPrimary">{user?.username}</h3>
              <p className="text-textSecondary">
                {isPremium ? 'Premium Member' : 'Free Member'}
              </p>
            </div>
          </div>

          {!isPremium ? (
            <div className="card">
              <div className="text-center">
                <Crown className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-textPrimary mb-2">Upgrade to Premium</h3>
                <p className="text-textSecondary text-sm mb-4">
                  Get advanced analytics, ad-free experience, and exclusive insights
                </p>
                <div className="text-center mb-4">
                  <span className="text-3xl font-bold text-textPrimary">$5</span>
                  <span className="text-textSecondary">/month</span>
                </div>
                <button 
                  onClick={() => setShowSubscription(true)}
                  className="w-full btn-primary"
                >
                  Upgrade Now
                </button>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="text-center">
                <Crown className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-textPrimary mb-2">Premium Active</h3>
                <p className="text-textSecondary text-sm mb-4">
                  You have access to all premium features
                </p>
                <button className="w-full btn-secondary">
                  Manage Subscription
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showSubscription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Upgrade to Premium</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textPrimary">Advanced match analytics</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textPrimary">Predictive insights</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textPrimary">Ad-free experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-textPrimary">Priority support</span>
              </div>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowSubscription(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={handleUpgrade}
                className="flex-1 btn-primary"
              >
                Subscribe $5/month
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
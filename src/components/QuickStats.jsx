import React from 'react'
import { TrendingUp, Users, Target } from 'lucide-react'

export const QuickStats = () => {
  const stats = [
    {
      label: 'Live Matches',
      value: '12',
      icon: TrendingUp,
      change: '+3 from yesterday'
    },
    {
      label: 'Active Users',
      value: '2.4K',
      icon: Users,
      change: '+12% this week'
    },
    {
      label: 'Goals Today',
      value: '47',
      icon: Target,
      change: '+8 in last hour'
    }
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Stats</h3>
      <div className="space-y-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-textSecondary">{stat.label}</p>
                  <p className="text-xl font-bold text-textPrimary">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
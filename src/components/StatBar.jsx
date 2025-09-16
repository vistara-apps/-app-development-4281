import React from 'react'

export const StatBar = ({ label, homeValue, awayValue, homeTeam, awayTeam, variant = 'default' }) => {
  const total = homeValue + awayValue
  const homePercentage = total > 0 ? (homeValue / total) * 100 : 50
  const awayPercentage = total > 0 ? (awayValue / total) * 100 : 50

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-textPrimary">{homeValue}</span>
        <span className="text-sm text-textSecondary">{label}</span>
        <span className="text-sm font-medium text-textPrimary">{awayValue}</span>
      </div>
      
      <div className="flex h-2 bg-surface rounded-full overflow-hidden">
        <div 
          className="bg-primary transition-all duration-300 ease-out"
          style={{ width: `${homePercentage}%` }}
        />
        <div 
          className="bg-accent transition-all duration-300 ease-out"
          style={{ width: `${awayPercentage}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-textSecondary">
        <span>{homeTeam}</span>
        <span>{awayTeam}</span>
      </div>
    </div>
  )
}
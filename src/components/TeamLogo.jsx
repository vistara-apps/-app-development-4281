import React from 'react'
import { Shield } from 'lucide-react'

export const TeamLogo = ({ team, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  return (
    <div className={`${sizeClasses[size]} bg-primary rounded-full flex items-center justify-center`}>
      {team.logo ? (
        <img src={team.logo} alt={team.name} className="w-full h-full object-cover rounded-full" />
      ) : (
        <Shield className={`${size === 'small' ? 'w-3 h-3' : size === 'medium' ? 'w-4 h-4' : 'w-6 h-6'} text-white`} />
      )}
    </div>
  )
}
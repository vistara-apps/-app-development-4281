import React from 'react'
import { Play, Clock, CheckCircle } from 'lucide-react'
import { TeamLogo } from './TeamLogo'

export const ScoreCard = ({ match, onClick, variant = 'default' }) => {
  const getStatusIcon = () => {
    switch (match.status) {
      case 'live':
        return <Play className="w-4 h-4 text-accent" />
      case 'upcoming':
        return <Clock className="w-4 h-4 text-textSecondary" />
      case 'finished':
        return <CheckCircle className="w-4 h-4 text-textSecondary" />
      default:
        return null
    }
  }

  const getStatusText = () => {
    switch (match.status) {
      case 'live':
        return `${match.minute || 45}'`
      case 'upcoming':
        return new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      case 'finished':
        return 'FT'
      default:
        return ''
    }
  }

  return (
    <div 
      className="card hover:shadow-highlight transition-all duration-150 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className={`text-sm font-medium ${
            match.status === 'live' ? 'text-accent' : 'text-textSecondary'
          }`}>
            {getStatusText()}
          </span>
        </div>
        
        {match.status === 'live' && (
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-xs text-accent font-medium">LIVE</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TeamLogo team={match.homeTeam} size="medium" />
            <span className="font-medium text-textPrimary group-hover:text-primary transition-colors">
              {match.homeTeam.name}
            </span>
          </div>
          <span className={`text-2xl font-bold ${
            match.status === 'live' ? 'score-live' : 'text-textPrimary'
          }`}>
            {match.homeScore}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TeamLogo team={match.awayTeam} size="medium" />
            <span className="font-medium text-textPrimary group-hover:text-primary transition-colors">
              {match.awayTeam.name}
            </span>
          </div>
          <span className={`text-2xl font-bold ${
            match.status === 'live' ? 'score-live' : 'text-textPrimary'
          }`}>
            {match.awayScore}
          </span>
        </div>
      </div>

      {match.league && (
        <div className="mt-3 pt-3 border-t border-surface">
          <span className="text-xs text-textSecondary">{match.league}</span>
        </div>
      )}
    </div>
  )
}
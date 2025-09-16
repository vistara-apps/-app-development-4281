import React from 'react'
import { Flame } from 'lucide-react'
import { TeamLogo } from './TeamLogo'

export const TrendingMatches = ({ matches }) => {
  const topMatches = matches.slice(0, 3)

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Flame className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-textPrimary">Trending Now</h3>
      </div>
      
      <div className="space-y-3">
        {topMatches.map((match, index) => (
          <div key={match.matchId} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-bg transition-colors">
            <span className="text-xs text-textSecondary w-4">#{index + 1}</span>
            <div className="flex items-center space-x-2 flex-1">
              <TeamLogo team={match.homeTeam} size="small" />
              <span className="text-sm text-textPrimary">{match.homeTeam.name}</span>
              <span className="text-accent font-bold">{match.homeScore}</span>
              <span className="text-textSecondary">-</span>
              <span className="text-accent font-bold">{match.awayScore}</span>
              <TeamLogo team={match.awayTeam} size="small" />
            </div>
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          </div>
        ))}
      </div>
    </div>
  )
}
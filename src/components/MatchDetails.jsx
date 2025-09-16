import React, { useState } from 'react'
import { ArrowLeft, MessageCircle, BarChart3, Users } from 'lucide-react'
import { TeamLogo } from './TeamLogo'
import { StatBar } from './StatBar'
import { CommentThread } from './CommentThread'
import { useAuth } from '../contexts/AuthContext'

export const MatchDetails = ({ match, onBack }) => {
  const [activeTab, setActiveTab] = useState('stats')
  const { isPremium } = useAuth()

  const tabs = [
    { id: 'stats', label: 'Statistics', icon: BarChart3 },
    { id: 'discussion', label: 'Discussion', icon: MessageCircle },
    { id: 'lineups', label: 'Lineups', icon: Users },
  ]

  const matchStats = {
    possession: { home: 65, away: 35 },
    shots: { home: 12, away: 8 },
    shotsOnTarget: { home: 5, away: 3 },
    corners: { home: 7, away: 4 },
    fouls: { home: 9, away: 11 },
    yellowCards: { home: 2, away: 3 },
    redCards: { home: 0, away: 1 }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-textSecondary hover:text-textPrimary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="card mb-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-accent font-medium">LIVE - {match.minute || 67}'</span>
          </div>
          <div className="text-xs text-textSecondary mb-4">{match.league}</div>
        </div>

        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="text-center flex-1">
            <TeamLogo team={match.homeTeam} size="large" />
            <h2 className="text-xl font-bold text-textPrimary mt-2">{match.homeTeam.name}</h2>
          </div>
          
          <div className="text-center px-8">
            <div className="text-4xl font-bold score-live">
              {match.homeScore} - {match.awayScore}
            </div>
          </div>
          
          <div className="text-center flex-1">
            <TeamLogo team={match.awayTeam} size="large" />
            <h2 className="text-xl font-bold text-textPrimary mt-2">{match.awayTeam.name}</h2>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="border-b border-surface mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {activeTab === 'stats' && (
          <div className="space-y-6">
            {!isPremium && (
              <div className="bg-gradient-to-r from-accent/10 to-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-primary mb-2">Premium Statistics</h3>
                <p className="text-textSecondary text-sm mb-3">
                  Unlock detailed match analytics, player performance metrics, and predictive insights.
                </p>
                <button className="btn-primary text-sm">
                  Upgrade to Premium
                </button>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-textPrimary">Match Statistics</h3>
                <StatBar
                  label="Possession"
                  homeValue={matchStats.possession.home}
                  awayValue={matchStats.possession.away}
                  homeTeam={match.homeTeam.name}
                  awayTeam={match.awayTeam.name}
                />
                <StatBar
                  label="Shots"
                  homeValue={matchStats.shots.home}
                  awayValue={matchStats.shots.away}
                  homeTeam={match.homeTeam.name}
                  awayTeam={match.awayTeam.name}
                />
                <StatBar
                  label="Shots on Target"
                  homeValue={matchStats.shotsOnTarget.home}
                  awayValue={matchStats.shotsOnTarget.away}
                  homeTeam={match.homeTeam.name}
                  awayTeam={match.awayTeam.name}
                />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-textPrimary">Additional Stats</h3>
                <StatBar
                  label="Corners"
                  homeValue={matchStats.corners.home}
                  awayValue={matchStats.corners.away}
                  homeTeam={match.homeTeam.name}
                  awayTeam={match.awayTeam.name}
                />
                <StatBar
                  label="Fouls"
                  homeValue={matchStats.fouls.home}
                  awayValue={matchStats.fouls.away}
                  homeTeam={match.homeTeam.name}
                  awayTeam={match.awayTeam.name}
                />
                <StatBar
                  label="Yellow Cards"
                  homeValue={matchStats.yellowCards.home}
                  awayValue={matchStats.yellowCards.away}
                  homeTeam={match.homeTeam.name}
                  awayTeam={match.awayTeam.name}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'discussion' && (
          <CommentThread matchId={match.matchId} />
        )}

        {activeTab === 'lineups' && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-textSecondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-textPrimary mb-2">Lineups Coming Soon</h3>
            <p className="text-textSecondary">Team lineups and formation details will be available soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
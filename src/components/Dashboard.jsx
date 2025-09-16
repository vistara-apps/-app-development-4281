import React, { useState, useEffect } from 'react'
import { ScoreCard } from './ScoreCard'
import { TrendingMatches } from './TrendingMatches'
import { QuickStats } from './QuickStats'
import { mockMatches } from '../data/mockData'

export const Dashboard = ({ onMatchSelect }) => {
  const [matches, setMatches] = useState(mockMatches)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    // Simulate real-time score updates
    const interval = setInterval(() => {
      setMatches(prevMatches => 
        prevMatches.map(match => {
          if (match.status === 'live' && Math.random() > 0.95) {
            const isHomeGoal = Math.random() > 0.5
            return {
              ...match,
              homeScore: match.homeScore + (isHomeGoal ? 1 : 0),
              awayScore: match.awayScore + (!isHomeGoal ? 1 : 0),
              lastUpdate: new Date().toISOString()
            }
          }
          return match
        })
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const filteredMatches = matches.filter(match => {
    if (filter === 'all') return true
    return match.status === filter
  })

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Live Football Scores</h1>
        <p className="text-textSecondary">Stay updated with the latest matches and scores</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-textPrimary">Today's Matches</h2>
            <div className="flex space-x-2">
              {['all', 'live', 'finished', 'upcoming'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    filter === status
                      ? 'bg-primary text-white'
                      : 'bg-surface text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {filteredMatches.map((match) => (
              <ScoreCard
                key={match.matchId}
                match={match}
                onClick={() => onMatchSelect(match)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <QuickStats />
          <TrendingMatches matches={matches.filter(m => m.status === 'live')} />
        </div>
      </div>
    </div>
  )
}
export const mockMatches = [
  {
    matchId: '1',
    homeTeam: { teamId: '1', name: 'Manchester United', logo: null },
    awayTeam: { teamId: '2', name: 'Liverpool', logo: null },
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    minute: 67,
    startTime: new Date().toISOString(),
    league: 'Premier League',
    lastUpdate: new Date().toISOString()
  },
  {
    matchId: '2',
    homeTeam: { teamId: '3', name: 'Barcelona', logo: null },
    awayTeam: { teamId: '4', name: 'Real Madrid', logo: null },
    homeScore: 1,
    awayScore: 3,
    status: 'finished',
    startTime: new Date(Date.now() - 7200000).toISOString(),
    league: 'La Liga',
    lastUpdate: new Date(Date.now() - 3600000).toISOString()
  },
  {
    matchId: '3',
    homeTeam: { teamId: '5', name: 'Chelsea', logo: null },
    awayTeam: { teamId: '6', name: 'Arsenal', logo: null },
    homeScore: 0,
    awayScore: 0,
    status: 'live',
    minute: 23,
    startTime: new Date(Date.now() - 1380000).toISOString(),
    league: 'Premier League',
    lastUpdate: new Date().toISOString()
  },
  {
    matchId: '4',
    homeTeam: { teamId: '7', name: 'Bayern Munich', logo: null },
    awayTeam: { teamId: '8', name: 'Borussia Dortmund', logo: null },
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    startTime: new Date(Date.now() + 3600000).toISOString(),
    league: 'Bundesliga',
    lastUpdate: new Date().toISOString()
  },
  {
    matchId: '5',
    homeTeam: { teamId: '9', name: 'PSG', logo: null },
    awayTeam: { teamId: '10', name: 'Marseille', logo: null },
    homeScore: 2,
    awayScore: 2,
    status: 'live',
    minute: 89,
    startTime: new Date(Date.now() - 5340000).toISOString(),
    league: 'Ligue 1',
    lastUpdate: new Date().toISOString()
  },
  {
    matchId: '6',
    homeTeam: { teamId: '11', name: 'Inter Milan', logo: null },
    awayTeam: { teamId: '12', name: 'AC Milan', logo: null },
    homeScore: 1,
    awayScore: 0,
    status: 'finished',
    startTime: new Date(Date.now() - 10800000).toISOString(),
    league: 'Serie A',
    lastUpdate: new Date(Date.now() - 7200000).toISOString()
  }
]

export const mockUsers = [
  {
    userId: '1',
    username: 'FootballFan123',
    email: 'fan@example.com',
    subscriptionStatus: 'free',
    favoriteTeams: ['1', '3'],
    notifications: true
  },
  {
    userId: '2',
    username: 'SoccerExpert',
    email: 'expert@example.com',
    subscriptionStatus: 'premium',
    favoriteTeams: ['2', '4', '5'],
    notifications: true
  }
]
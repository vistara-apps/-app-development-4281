import React, { useState, useEffect } from 'react'
import { AuthProvider } from './contexts/AuthContext'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { MatchDetails } from './components/MatchDetails'
import { Profile } from './components/Profile'
import { Login } from './components/Login'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedMatch, setSelectedMatch] = useState(null)

  return (
    <AuthProvider>
      <AppShell currentView={currentView} onViewChange={setCurrentView}>
        {currentView === 'login' && <Login onViewChange={setCurrentView} />}
        {currentView === 'dashboard' && (
          <Dashboard 
            onMatchSelect={(match) => {
              setSelectedMatch(match)
              setCurrentView('match')
            }}
          />
        )}
        {currentView === 'match' && selectedMatch && (
          <MatchDetails 
            match={selectedMatch} 
            onBack={() => setCurrentView('dashboard')}
          />
        )}
        {currentView === 'profile' && <Profile />}
      </AppShell>
    </AuthProvider>
  )
}

export default App
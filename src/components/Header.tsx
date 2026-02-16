'use client'

import { Search } from 'lucide-react'

interface HeaderProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  activeView: string
}

export default function Header({ searchQuery, setSearchQuery, activeView }: HeaderProps) {
  const getViewTitle = () => {
    switch (activeView) {
      case 'dashboard':
        return 'Dashboard Overview'
      case 'memory':
        return 'Memory Files'
      case 'notes':
        return 'Notes & Documents'
      case 'conversations':
        return 'Conversation History'
      case 'search':
        return 'Search Everything'
      default:
        return 'Second Brain'
    }
  }

  return (
    <header className="glass-card m-4 mb-0 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{getViewTitle()}</h1>
          <p className="text-blue-200 text-sm">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-200 w-5 h-5" />
            <input
              type="text"
              placeholder="Search your knowledge base..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 w-64"
            />
          </div>
          
          <div className="text-sm text-blue-200">
            🏠 Jarvis AI
          </div>
        </div>
      </div>
    </header>
  )
}
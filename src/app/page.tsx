'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import Dashboard from '@/components/Dashboard'
import MemoryViewer from '@/components/MemoryViewer'
import NotesManager from '@/components/NotesManager'
import ConversationHistory from '@/components/ConversationHistory'
import Search from '@/components/Search'

export default function HomePage() {
  const [activeView, setActiveView] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'memory':
        return <MemoryViewer searchQuery={searchQuery} />
      case 'notes':
        return <NotesManager searchQuery={searchQuery} />
      case 'conversations':
        return <ConversationHistory searchQuery={searchQuery} />
      case 'search':
        return <Search query={searchQuery} />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col">
        <Header 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery}
          activeView={activeView}
        />
        <main className="flex-1 overflow-hidden p-6">
          {renderActiveView()}
        </main>
      </div>
    </div>
  )
}
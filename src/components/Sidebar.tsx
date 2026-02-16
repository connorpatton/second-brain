'use client'

import { Home, Brain, FileText, MessageCircle, Search, Settings } from 'lucide-react'

interface SidebarProps {
  activeView: string
  setActiveView: (view: string) => void
}

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: Home },
  { id: 'memory', name: 'Memory Files', icon: Brain },
  { id: 'notes', name: 'Notes & Docs', icon: FileText },
  { id: 'conversations', name: 'Conversations', icon: MessageCircle },
  { id: 'search', name: 'Search All', icon: Search },
]

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <div className="w-64 glass-card m-4 p-4 flex flex-col">
      <div className="flex items-center mb-8">
        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white">Second Brain</h1>
          <p className="text-sm text-blue-200">Connor's Knowledge Base</p>
        </div>
      </div>

      <nav className="space-y-2 flex-1">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`sidebar-item w-full text-left ${
                activeView === item.id ? 'active' : ''
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-8 pt-4 border-t border-white/20">
        <div className="text-xs text-blue-200 mb-2">Status</div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <span className="text-xs text-white">Online & Ready</span>
        </div>
      </div>
    </div>
  )
}
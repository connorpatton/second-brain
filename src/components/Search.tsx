'use client'

import { useState, useEffect } from 'react'
import { Search as SearchIcon, Filter, FileText, Brain, MessageCircle, Calendar } from 'lucide-react'

interface SearchResult {
  id: string
  title: string
  content: string
  type: 'memory' | 'note' | 'conversation' | 'daily'
  path: string
  timestamp: string
  relevance: number
}

interface SearchProps {
  query: string
}

export default function Search({ query }: SearchProps) {
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedType, setSelectedType] = useState<string>('all')

  useEffect(() => {
    if (query.trim()) {
      setIsSearching(true)
      // Simulate search delay
      setTimeout(() => {
        performSearch(query)
        setIsSearching(false)
      }, 500)
    } else {
      setResults([])
    }
  }, [query])

  const performSearch = (searchQuery: string) => {
    // In a real implementation, this would use semantic search across all files
    const mockResults: SearchResult[] = [
      {
        id: '1',
        title: 'Kansas City Restaurants',
        content: 'For future reservation assistance - Novel KC (East Crossroads Art District), The Town Company (Hotel Kansas City), Rye KC (Midwestern cuisine)...',
        type: 'memory',
        path: '/workspace/MEMORY.md',
        timestamp: '2026-02-15 17:11:00',
        relevance: 0.95
      },
      {
        id: '2',
        title: 'Real Estate Investing Focus',
        content: 'Real estate investor focused on: Wholesaling, Fix and flips, Buying rentals for co-living...',
        type: 'note',
        path: '/workspace/USER.md',
        timestamp: '2026-02-14 20:39:00',
        relevance: 0.88
      },
      {
        id: '3',
        title: 'YouTube Video Analysis Discussion',
        content: 'Discussion about analyzing a wholesaling YouTube video "100k vs $1M: The Difference Between Newbies and Rich Wholesalers"...',
        type: 'conversation',
        path: 'session:slack-dm-1',
        timestamp: '2026-02-16 07:43:03',
        relevance: 0.85
      },
      {
        id: '4',
        title: 'Mission Control Dashboard',
        content: 'Created interactive HTML dashboard (mission-control.html) showing capabilities and tracking completed tasks...',
        type: 'memory',
        path: '/workspace/MEMORY.md',
        timestamp: '2026-02-15 17:11:00',
        relevance: 0.78
      },
      {
        id: '5',
        title: 'Today\'s Activities',
        content: 'YouTube video analysis request, dashboard rebuild using Next.js, second brain system development...',
        type: 'daily',
        path: '/workspace/memory/2026-02-16.md',
        timestamp: '2026-02-16 07:43:00',
        relevance: 0.72
      }
    ].filter(result => 
      result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.content.toLowerCase().includes(searchQuery.toLowerCase())
    ).sort((a, b) => b.relevance - a.relevance)

    setResults(mockResults)
  }

  const searchTypes = [
    { id: 'all', name: 'All Results', icon: SearchIcon, count: results.length },
    { id: 'memory', name: 'Memory', icon: Brain, count: results.filter(r => r.type === 'memory').length },
    { id: 'note', name: 'Notes', icon: FileText, count: results.filter(r => r.type === 'note').length },
    { id: 'conversation', name: 'Conversations', icon: MessageCircle, count: results.filter(r => r.type === 'conversation').length },
    { id: 'daily', name: 'Daily Logs', icon: Calendar, count: results.filter(r => r.type === 'daily').length }
  ]

  const filteredResults = selectedType === 'all' 
    ? results 
    : results.filter(r => r.type === selectedType)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'memory': return Brain
      case 'note': return FileText
      case 'conversation': return MessageCircle
      case 'daily': return Calendar
      default: return FileText
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'memory': return 'text-purple-400 bg-purple-400/20'
      case 'note': return 'text-green-400 bg-green-400/20'
      case 'conversation': return 'text-blue-400 bg-blue-400/20'
      case 'daily': return 'text-yellow-400 bg-yellow-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text
    const regex = new RegExp(`(${query})`, 'gi')
    return text.replace(regex, '<mark className="bg-yellow-300/30 text-yellow-200">$1</mark>')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Search Info */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Search Results {query && `for "${query}"`}
            </h2>
            <p className="text-blue-200">
              {isSearching ? 'Searching across all knowledge...' : `Found ${results.length} results`}
            </p>
          </div>
          
          {isSearching && (
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          )}
        </div>
        
        {/* Type Filters */}
        <div className="mt-6">
          <div className="flex items-center mb-3">
            <Filter className="w-4 h-4 mr-2 text-blue-200" />
            <span className="text-sm text-blue-200">Filter by type</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {searchTypes.map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  disabled={type.count === 0}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    selectedType === type.id
                      ? 'bg-blue-500 text-white'
                      : type.count > 0
                        ? 'bg-white/5 text-blue-200 hover:bg-white/10'
                        : 'bg-white/5 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{type.name}</span>
                  <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
                    {type.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Search Results */}
      {!query.trim() ? (
        <div className="glass-card p-12 text-center">
          <SearchIcon className="w-16 h-16 text-blue-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Search Your Knowledge Base</h3>
          <p className="text-blue-200 mb-4">
            Enter a search term to find information across all your files, memories, and conversations.
          </p>
          <div className="text-sm text-blue-300">
            <p>💡 Try searching for:</p>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              <span className="bg-white/10 px-2 py-1 rounded">"real estate"</span>
              <span className="bg-white/10 px-2 py-1 rounded">"wholesaling"</span>
              <span className="bg-white/10 px-2 py-1 rounded">"Kansas City"</span>
              <span className="bg-white/10 px-2 py-1 rounded">"dashboard"</span>
            </div>
          </div>
        </div>
      ) : filteredResults.length === 0 && !isSearching ? (
        <div className="glass-card p-12 text-center">
          <SearchIcon className="w-16 h-16 text-blue-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Results Found</h3>
          <p className="text-blue-200">
            No results found for "{query}". Try different keywords or check your spelling.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredResults.map((result) => {
            const Icon = getTypeIcon(result.type)
            return (
              <div key={result.id} className="glass-card p-6 hover:bg-white/15 transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <Icon className="w-5 h-5 mr-3 text-blue-400" />
                    <div>
                      <h4 className="text-white font-semibold"
                          dangerouslySetInnerHTML={{ 
                            __html: highlightText(result.title, query) 
                          }} />
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(result.type)}`}>
                          {result.type}
                        </span>
                        <span className="text-blue-300 text-xs">
                          {new Date(result.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-blue-300">
                    {Math.round(result.relevance * 100)}% match
                  </div>
                </div>
                
                <p className="text-sm text-blue-200 mb-3 leading-relaxed"
                   dangerouslySetInnerHTML={{ 
                     __html: highlightText(result.content, query) 
                   }} />
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-blue-300 font-mono">{result.path}</span>
                  <button className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-white transition-colors">
                    Open
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
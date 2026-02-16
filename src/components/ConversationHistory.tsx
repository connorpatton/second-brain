'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, User, Bot, Calendar, Filter, Star } from 'lucide-react'

interface Conversation {
  id: string
  title: string
  timestamp: string
  platform: 'slack' | 'main' | 'isolated'
  messageCount: number
  summary: string
  importance: 'high' | 'medium' | 'low'
  tags: string[]
}

interface ConversationHistoryProps {
  searchQuery: string
}

export default function ConversationHistory({ searchQuery }: ConversationHistoryProps) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [filterPlatform, setFilterPlatform] = useState<string>('all')

  useEffect(() => {
    // In a real implementation, this would fetch from session history
    setConversations([
      {
        id: '1',
        title: 'YouTube Video Analysis Request',
        timestamp: '2026-02-16 07:43:03',
        platform: 'slack',
        messageCount: 15,
        summary: 'Discussion about analyzing a wholesaling YouTube video "100k vs $1M: The Difference Between Newbies and Rich Wholesalers"',
        importance: 'high',
        tags: ['real-estate', 'wholesaling', 'youtube', 'analysis']
      },
      {
        id: '2',
        title: 'Second Brain Dashboard Rebuild',
        timestamp: '2026-02-16 07:43:00',
        platform: 'slack',
        messageCount: 3,
        summary: 'Connor requested rebuilding mission control as a Next.js second brain system',
        importance: 'high',
        tags: ['development', 'dashboard', 'nextjs', 'second-brain']
      },
      {
        id: '3',
        title: 'Mission Control Dashboard Creation',
        timestamp: '2026-02-15 17:06:00',
        platform: 'main',
        messageCount: 8,
        summary: 'Created interactive HTML dashboard showing capabilities and completed tasks',
        importance: 'medium',
        tags: ['dashboard', 'html', 'mission-control', 'setup']
      },
      {
        id: '4',
        title: 'TTS Voice Configuration',
        timestamp: '2026-02-15 16:59:00',
        platform: 'main',
        messageCount: 5,
        summary: 'Updated TOOLS.md with preferred ElevenLabs voice ID and TTS settings',
        importance: 'medium',
        tags: ['configuration', 'tts', 'voice', 'elevenlabs']
      },
      {
        id: '5',
        title: 'Initial Setup & Introduction',
        timestamp: '2026-02-15 16:51:00',
        platform: 'slack',
        messageCount: 12,
        summary: 'First conversation setting up Jarvis, reviewing capabilities, and establishing workflow preferences',
        importance: 'high',
        tags: ['setup', 'introduction', 'capabilities', 'onboarding']
      }
    ])
  }, [])

  const platforms = [
    { id: 'all', name: 'All Platforms', count: conversations.length },
    { id: 'slack', name: 'Slack', count: conversations.filter(c => c.platform === 'slack').length },
    { id: 'main', name: 'Main Session', count: conversations.filter(c => c.platform === 'main').length },
    { id: 'isolated', name: 'Isolated', count: conversations.filter(c => c.platform === 'isolated').length }
  ]

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conv.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conv.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesPlatform = filterPlatform === 'all' || conv.platform === filterPlatform
    return matchesSearch && matchesPlatform
  })

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high': return 'text-red-400 bg-red-400/20'
      case 'medium': return 'text-yellow-400 bg-yellow-400/20'
      case 'low': return 'text-green-400 bg-green-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'slack': return '💬'
      case 'main': return '🏠'
      case 'isolated': return '🔒'
      default: return '💭'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </h3>
          <div className="text-sm text-blue-200">
            {filteredConversations.length} conversations found
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setFilterPlatform(platform.id)}
              className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                filterPlatform === platform.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-blue-200 hover:bg-white/10'
              }`}
            >
              {platform.name} ({platform.count})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversations List */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Conversations</h3>
          <div className="space-y-4">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`glass-card p-4 cursor-pointer hover:bg-white/15 transition-all duration-200 ${
                  selectedConversation?.id === conversation.id ? 'ring-2 ring-blue-400' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <span className="text-lg mr-2">{getPlatformIcon(conversation.platform)}</span>
                    <div>
                      <h4 className="text-white font-medium">{conversation.title}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs ${getImportanceColor(conversation.importance)}`}>
                          {conversation.importance}
                        </span>
                        <span className="text-blue-300 text-xs">{conversation.platform}</span>
                      </div>
                    </div>
                  </div>
                  {conversation.importance === 'high' && (
                    <Star className="w-4 h-4 text-yellow-400" />
                  )}
                </div>
                
                <p className="text-sm text-blue-200 mb-3 line-clamp-2">
                  {conversation.summary}
                </p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-blue-300">
                    {new Date(conversation.timestamp).toLocaleString()}
                  </span>
                  <span className="text-blue-300">
                    {conversation.messageCount} messages
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-1 mt-2">
                  {conversation.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-white/5 rounded text-xs text-blue-200">
                      #{tag}
                    </span>
                  ))}
                  {conversation.tags.length > 3 && (
                    <span className="px-2 py-1 bg-white/5 rounded text-xs text-blue-200">
                      +{conversation.tags.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {filteredConversations.length === 0 && (
            <div className="glass-card p-8 text-center">
              <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-white">No conversations found matching your criteria.</p>
              <p className="text-blue-200 text-sm mt-1">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>

        {/* Conversation Details */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Conversation Details</h3>
          
          {selectedConversation ? (
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{getPlatformIcon(selectedConversation.platform)}</span>
                  <div>
                    <h4 className="text-white font-semibold">{selectedConversation.title}</h4>
                    <p className="text-blue-200 text-sm">
                      {new Date(selectedConversation.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h5 className="text-white font-medium mb-2">Summary</h5>
                  <p className="text-blue-200 text-sm leading-relaxed">
                    {selectedConversation.summary}
                  </p>
                </div>
                
                <div>
                  <h5 className="text-white font-medium mb-2">Details</h5>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-blue-300">Platform:</span>
                      <div className="text-white">{selectedConversation.platform}</div>
                    </div>
                    <div>
                      <span className="text-blue-300">Messages:</span>
                      <div className="text-white">{selectedConversation.messageCount}</div>
                    </div>
                    <div>
                      <span className="text-blue-300">Importance:</span>
                      <div className={`inline-block px-2 py-1 rounded-full text-xs ${getImportanceColor(selectedConversation.importance)}`}>
                        {selectedConversation.importance}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-white font-medium mb-2">Tags</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedConversation.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-white/20">
                <button className="w-full py-2 px-4 bg-blue-500 hover:bg-blue-600 rounded-lg text-white text-sm transition-colors">
                  View Full Conversation
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-white">Select a conversation to view details.</p>
              <p className="text-blue-200 text-sm mt-1">Click on any conversation card to see more information.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
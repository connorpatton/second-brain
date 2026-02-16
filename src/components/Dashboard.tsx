'use client'

import { useState, useEffect } from 'react'
import { Brain, FileText, MessageCircle, Clock, TrendingUp, Star } from 'lucide-react'

interface DashboardStats {
  memoryFiles: number
  noteFiles: number
  conversations: number
  lastActivity: string
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    memoryFiles: 0,
    noteFiles: 0,
    conversations: 0,
    lastActivity: 'Loading...'
  })

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'memory',
      title: 'Updated MEMORY.md',
      description: 'Added Kansas City restaurant recommendations',
      timestamp: '2 hours ago',
      icon: Brain
    },
    {
      id: 2,
      type: 'task',
      title: 'Mission Control Dashboard',
      description: 'Created interactive HTML dashboard',
      timestamp: '1 day ago',
      icon: TrendingUp
    },
    {
      id: 3,
      type: 'conversation',
      title: 'YouTube Video Analysis',
      description: 'Discussed wholesaling scaling strategies',
      timestamp: '2 days ago',
      icon: MessageCircle
    }
  ])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats')
        const data = await response.json()
        if (data.stats) {
          setStats({
            memoryFiles: data.stats.memoryFiles,
            noteFiles: data.stats.noteFiles,
            conversations: data.stats.conversations,
            lastActivity: data.stats.lastActivity
          })
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
      }
    }
    fetchStats()
  }, [])

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="glass-card p-6 hover:bg-white/15 transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-blue-200 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Memory Files"
          value={stats.memoryFiles}
          icon={Brain}
          color="text-purple-400"
        />
        <StatCard
          title="Notes & Docs"
          value={stats.noteFiles}
          icon={FileText}
          color="text-green-400"
        />
        <StatCard
          title="Conversations"
          value={stats.conversations}
          icon={MessageCircle}
          color="text-blue-400"
        />
        <StatCard
          title="Status"
          value={stats.lastActivity}
          icon={Clock}
          color="text-yellow-400"
        />
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
          <Star className="w-5 h-5 text-yellow-400" />
        </div>
        
        <div className="space-y-4">
          {recentActivity.map((activity) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-200" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-medium">{activity.title}</h3>
                  <p className="text-blue-200 text-sm">{activity.description}</p>
                  <p className="text-blue-300 text-xs mt-1">{activity.timestamp}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white">
              📝 Create New Note
            </button>
            <button className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white">
              🧠 Update Memory
            </button>
            <button className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white">
              🔍 Search Everything
            </button>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">System Info</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-200">Location:</span>
              <span className="text-white">Overland Park, KS</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Time Zone:</span>
              <span className="text-white">America/Chicago</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Last Backup:</span>
              <span className="text-white">Today</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">AI Model:</span>
              <span className="text-white">Claude Sonnet 4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
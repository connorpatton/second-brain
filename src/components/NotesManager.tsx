'use client'

import { useState, useEffect } from 'react'
import { FileText, User, Settings, Heart, Plus, Folder } from 'lucide-react'

interface Note {
  name: string
  path: string
  category: 'system' | 'personal' | 'config'
  size: string
  lastModified: string
  description: string
}

interface NotesManagerProps {
  searchQuery: string
}

export default function NotesManager({ searchQuery }: NotesManagerProps) {
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await fetch('/api/files/notes')
        const data = await response.json()
        if (data.files) {
          setNotes(data.files)
        }
      } catch (error) {
        console.error('Error fetching notes:', error)
      }
    }
    fetchNotes()
  }, [])

  const categories = [
    { id: 'all', name: 'All Files', icon: FileText, count: notes.length },
    { id: 'system', name: 'System', icon: Settings, count: notes.filter(n => n.category === 'system').length },
    { id: 'personal', name: 'Personal', icon: User, count: notes.filter(n => n.category === 'personal').length },
    { id: 'config', name: 'Config', icon: Settings, count: notes.filter(n => n.category === 'config').length },
  ]

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || note.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'system': return 'text-blue-400 bg-blue-400/20'
      case 'personal': return 'text-green-400 bg-green-400/20'
      case 'config': return 'text-purple-400 bg-purple-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'system': return Settings
      case 'personal': return User
      case 'config': return Settings
      default: return FileText
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Categories */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Categories</h3>
          <button className="flex items-center space-x-2 px-3 py-1 bg-green-500 hover:bg-green-600 rounded-lg text-white text-sm transition-colors">
            <Plus className="w-4 h-4" />
            <span>New Note</span>
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-3 rounded-lg transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/5 text-blue-200 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5 mx-auto mb-2" />
                <div className="text-sm font-medium">{category.name}</div>
                <div className="text-xs opacity-75">{category.count} files</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotes.map((note) => {
          const Icon = getCategoryIcon(note.category)
          return (
            <div key={note.path} className="glass-card p-6 hover:bg-white/15 transition-all duration-200 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <Icon className={`w-6 h-6 mr-3 ${getCategoryColor(note.category)}`} />
                  <div>
                    <h4 className="text-white font-semibold">{note.name}</h4>
                    <div className={`inline-block px-2 py-1 rounded-full text-xs ${getCategoryColor(note.category)} mt-1`}>
                      {note.category}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-blue-200">{note.size}</div>
              </div>
              
              <p className="text-sm text-blue-200 mb-4 leading-relaxed">
                {note.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-blue-300">{note.lastModified}</span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-white text-xs">
                  Edit
                </button>
              </div>
              
              <div className="mt-3 text-xs text-blue-300 font-mono">
                {note.path}
              </div>
            </div>
          )
        })}
      </div>

      {filteredNotes.length === 0 && (
        <div className="glass-card p-8 text-center">
          <Folder className="w-12 h-12 text-blue-400 mx-auto mb-4" />
          <p className="text-white">No notes found matching your criteria.</p>
          <p className="text-blue-200 text-sm mt-1">
            {searchQuery ? 'Try a different search term.' : 'Select a different category or create a new note.'}
          </p>
        </div>
      )}
    </div>
  )
}
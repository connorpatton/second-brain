'use client'

import { useState, useEffect } from 'react'
import { Brain, Calendar, FileText, Edit3, Search } from 'lucide-react'

interface MemoryFile {
  name: string
  path: string
  type: 'main' | 'daily'
  size: string
  lastModified: string
  preview: string
  fullContent?: string
}

interface MemoryViewerProps {
  searchQuery: string
}

export default function MemoryViewer({ searchQuery }: MemoryViewerProps) {
  const [memoryFiles, setMemoryFiles] = useState<MemoryFile[]>([])
  const [selectedFile, setSelectedFile] = useState<MemoryFile | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    const fetchMemoryFiles = async () => {
      try {
        const response = await fetch('/api/files/memory')
        const data = await response.json()
        if (data.files) {
          setMemoryFiles(data.files)
        }
      } catch (error) {
        console.error('Error fetching memory files:', error)
      }
    }
    fetchMemoryFiles()
  }, [])

  const filteredFiles = memoryFiles.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    file.preview.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const FileCard = ({ file }: { file: MemoryFile }) => (
    <div
      className={`glass-card p-4 cursor-pointer hover:bg-white/15 transition-all duration-200 ${
        selectedFile?.name === file.name ? 'ring-2 ring-blue-400' : ''
      }`}
      onClick={() => setSelectedFile(file)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center">
          {file.type === 'main' ? (
            <Brain className="w-5 h-5 text-purple-400 mr-2" />
          ) : (
            <Calendar className="w-5 h-5 text-green-400 mr-2" />
          )}
          <span className="font-medium text-white">{file.name}</span>
        </div>
        <div className="text-xs text-blue-200">{file.size}</div>
      </div>
      
      <p className="text-sm text-blue-200 mb-3 line-clamp-2">
        {file.preview}
      </p>
      
      <div className="flex items-center justify-between text-xs">
        <span className="text-blue-300">{file.lastModified}</span>
        <div className="flex items-center space-x-2">
          <Edit3 className="w-3 h-3" />
          <span>Editable</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded text-sm ${
                viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-blue-200'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded text-sm ${
                viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-blue-200'
              }`}
            >
              List
            </button>
          </div>
          
          <div className="text-sm text-blue-200">
            {filteredFiles.length} files found
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Files Grid */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Memory Files</h3>
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 gap-4' : 'space-y-2'}>
            {filteredFiles.map((file) => (
              <FileCard key={file.path} file={file} />
            ))}
          </div>
          
          {filteredFiles.length === 0 && (
            <div className="glass-card p-8 text-center">
              <Search className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-white">No memory files found matching your search.</p>
              <p className="text-blue-200 text-sm mt-1">Try a different search term.</p>
            </div>
          )}
        </div>

        {/* File Viewer */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">File Preview</h3>
          
          {selectedFile ? (
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  {selectedFile.type === 'main' ? (
                    <Brain className="w-6 h-6 text-purple-400 mr-3" />
                  ) : (
                    <Calendar className="w-6 h-6 text-green-400 mr-3" />
                  )}
                  <div>
                    <h4 className="text-white font-semibold">{selectedFile.name}</h4>
                    <p className="text-blue-200 text-sm">{selectedFile.path}</p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded-lg text-white text-sm transition-colors">
                  <Edit3 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              </div>
              
              <div className="bg-black/20 rounded-lg p-4 font-mono text-sm text-green-300 max-h-96 overflow-y-auto">
                <pre className="whitespace-pre-wrap">{selectedFile.fullContent || selectedFile.preview}</pre>
              </div>
              
              <div className="mt-4 flex items-center justify-between text-sm">
                <div className="text-blue-200">
                  Last modified: {selectedFile.lastModified}
                </div>
                <div className="text-blue-200">
                  Size: {selectedFile.size}
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <FileText className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-white">Select a memory file to preview its contents.</p>
              <p className="text-blue-200 text-sm mt-1">Click on any file card to view details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
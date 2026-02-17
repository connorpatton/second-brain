import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import { existsSync } from 'fs'

// Support both local and Railway deployments
const WORKSPACE_DIR = process.env.WORKSPACE_DIR || '/home/connor_patton/.openclaw/workspace'

export async function GET(request: NextRequest) {
  try {
    const files: any[] = []
    
    // Check if workspace directory exists
    if (!existsSync(WORKSPACE_DIR)) {
      // Return sample data for Railway deployment
      return NextResponse.json({
        files: [
          {
            name: 'MEMORY.md',
            path: 'MEMORY.md',
            type: 'main',
            size: '2.3 KB',
            lastModified: 'today',
            preview: 'Jarvis Memory - Connor Patton\'s AI Assistant Knowledge Base...',
            fullContent: '# Jarvis Memory\n\n## About Connor\n- Personal AI Assistant\n- Launched February 2026\n\nFor live data, set WORKSPACE_DIR environment variable.'
          }
        ]
      })
    }
    
    // Read MEMORY.md
    try {
      const memoryPath = path.join(WORKSPACE_DIR, 'MEMORY.md')
      const stats = await fs.stat(memoryPath)
      const content = await fs.readFile(memoryPath, 'utf-8')
      const preview = content.split('\n').slice(0, 3).join(' ').substring(0, 150) + '...'
      
      files.push({
        name: 'MEMORY.md',
        path: 'MEMORY.md',
        type: 'main',
        size: formatBytes(stats.size),
        lastModified: formatDate(stats.mtime),
        preview: preview,
        fullContent: content
      })
    } catch (e) {
      console.log('MEMORY.md not found')
    }

    // Read memory/ directory
    const memoryDirPath = path.join(WORKSPACE_DIR, 'memory')
    try {
      const entries = await fs.readdir(memoryDirPath, { withFileTypes: true })
      
      for (const entry of entries) {
        if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.json'))) {
          const filePath = path.join(memoryDirPath, entry.name)
          const stats = await fs.stat(filePath)
          const content = await fs.readFile(filePath, 'utf-8')
          const preview = typeof content === 'string' 
            ? content.split('\n').slice(0, 2).join(' ').substring(0, 100) + '...'
            : JSON.stringify(content).substring(0, 100) + '...'
          
          files.push({
            name: entry.name,
            path: `memory/${entry.name}`,
            type: 'daily',
            size: formatBytes(stats.size),
            lastModified: formatDate(stats.mtime),
            preview: preview,
            fullContent: content
          })
        }
      }
    } catch (e) {
      console.log('Memory directory not found')
    }

    // Sort by date descending
    files.sort((a, b) => {
      if (a.type === 'main') return -1
      if (b.type === 'main') return 1
      return b.lastModified.localeCompare(a.lastModified)
    })

    return NextResponse.json({ files })
  } catch (error) {
    console.error('Error reading memory files:', error)
    return NextResponse.json(
      { error: 'Failed to read memory files' },
      { status: 500 }
    )
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function formatDate(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (hours < 1) return 'just now'
  if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`
  if (days === 1) return '1 day ago'
  if (days < 30) return `${days} days ago`
  
  return date.toLocaleDateString()
}

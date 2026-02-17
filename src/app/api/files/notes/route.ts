import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import { existsSync } from 'fs'

// Support both local and Railway deployments
const WORKSPACE_DIR = process.env.WORKSPACE_DIR || '/home/connor_patton/.openclaw/workspace'

const noteCategories: { [key: string]: string } = {
  'AGENTS.md': 'system',
  'SOUL.md': 'system',
  'USER.md': 'system',
  'IDENTITY.md': 'system',
  'OPTIMIZATION.md': 'system',
  'TOOLS.md': 'config',
  'HEARTBEAT.md': 'config',
  'MEMORY.md': 'personal'
}

export async function GET(request: NextRequest) {
  try {
    const files: any[] = []
    
    // Check if workspace directory exists
    if (!existsSync(WORKSPACE_DIR)) {
      // Return sample data for Railway deployment
      return NextResponse.json({
        files: [
          {
            name: 'SOUL.md',
            path: 'SOUL.md',
            category: 'system',
            size: '1.2 KB',
            lastModified: 'today',
            description: 'Core identity and personality configuration',
            preview: '# SOUL.md — Jarvis Core Identity...',
            fullContent: '# SOUL.md\n\nJarvis Core Identity Configuration\n\nFor live data, set WORKSPACE_DIR environment variable.'
          }
        ]
      })
    }
    
    const noteFiles = [
      'AGENTS.md',
      'SOUL.md',
      'USER.md',
      'IDENTITY.md',
      'OPTIMIZATION.md',
      'TOOLS.md',
      'HEARTBEAT.md'
    ]

    for (const fileName of noteFiles) {
      try {
        const filePath = path.join(WORKSPACE_DIR, fileName)
        const stats = await fs.stat(filePath)
        const content = await fs.readFile(filePath, 'utf-8')
        const preview = content.split('\n').slice(0, 2).join(' ').substring(0, 120) + '...'
        
        files.push({
          name: fileName,
          path: fileName,
          category: noteCategories[fileName] || 'personal',
          size: formatBytes(stats.size),
          lastModified: formatDate(stats.mtime),
          description: getDescription(fileName),
          preview: preview,
          fullContent: content
        })
      } catch (e) {
        console.log(`File ${fileName} not found`)
      }
    }

    return NextResponse.json({ files })
  } catch (error) {
    console.error('Error reading note files:', error)
    return NextResponse.json(
      { error: 'Failed to read note files' },
      { status: 500 }
    )
  }
}

function getDescription(fileName: string): string {
  const descriptions: { [key: string]: string } = {
    'AGENTS.md': 'Workspace guide and agent conventions',
    'SOUL.md': 'Core identity and personality configuration',
    'USER.md': 'User profile and preferences',
    'IDENTITY.md': 'Assistant identity and branding',
    'OPTIMIZATION.md': 'Performance and optimization settings',
    'TOOLS.md': 'Tool configuration and local setup',
    'HEARTBEAT.md': 'Heartbeat monitoring configuration'
  }
  return descriptions[fileName] || 'Configuration file'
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

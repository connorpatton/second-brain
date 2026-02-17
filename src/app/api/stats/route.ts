import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import { existsSync } from 'fs'

// Support both local and Railway deployments
const WORKSPACE_DIR = process.env.WORKSPACE_DIR || '/home/connor_patton/.openclaw/workspace'

export async function GET(request: NextRequest) {
  try {
    // Check if workspace directory exists
    if (!existsSync(WORKSPACE_DIR)) {
      // Return sample stats for Railway deployment
      return NextResponse.json({
        stats: {
          memoryFiles: 1,
          noteFiles: 1,
          conversations: 0,
          status: 'Live (Sample Data)',
          lastActivity: 'System running',
          timestamp: new Date().toISOString()
        }
      })
    }
    
    let memoryFileCount = 0
    let noteFileCount = 0
    let totalSize = 0

    // Count memory files
    try {
      const memoryDirPath = path.join(WORKSPACE_DIR, 'memory')
      const entries = await fs.readdir(memoryDirPath, { withFileTypes: true })
      memoryFileCount = entries.filter(e => e.isFile()).length
    } catch (e) {
      console.log('Memory directory not found')
    }

    // Count main memory file
    try {
      await fs.stat(path.join(WORKSPACE_DIR, 'MEMORY.md'))
      memoryFileCount += 1
    } catch (e) {}

    // Count notes
    const noteFiles = ['AGENTS.md', 'SOUL.md', 'USER.md', 'IDENTITY.md', 'OPTIMIZATION.md', 'TOOLS.md', 'HEARTBEAT.md']
    for (const file of noteFiles) {
      try {
        await fs.stat(path.join(WORKSPACE_DIR, file))
        noteFileCount += 1
      } catch (e) {}
    }

    // Get last activity
    const lastActivity = 'System active'

    return NextResponse.json({
      stats: {
        memoryFiles: memoryFileCount,
        noteFiles: noteFileCount,
        conversations: 0,
        status: 'Live',
        lastActivity: lastActivity,
        timestamp: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('Error getting stats:', error)
    return NextResponse.json(
      { error: 'Failed to get stats' },
      { status: 500 }
    )
  }
}

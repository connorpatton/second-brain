# Second Brain - Jarvis Knowledge Management System

A modern Next.js-based second brain system for Connor Patton's AI assistant, providing comprehensive access to notes, memories, conversations, and knowledge.

## 🧠 Features

- **Dashboard Overview**: Real-time stats and recent activity
- **Memory Management**: View and organize MEMORY.md and daily memory files
- **Notes System**: Categorized access to all workspace documentation
- **Conversation History**: Searchable chat and interaction logs
- **Universal Search**: Semantic search across all content types
- **Modern UI**: Glass-morphism design with responsive layout

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 📁 Project Structure

```
second-brain/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and themes
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main application
│   ├── components/
│   │   ├── Dashboard.tsx         # Overview dashboard
│   │   ├── MemoryViewer.tsx      # Memory file management
│   │   ├── NotesManager.tsx      # Notes and documentation
│   │   ├── ConversationHistory.tsx # Chat history
│   │   ├── Search.tsx            # Universal search
│   │   ├── Header.tsx           # App header with search
│   │   └── Sidebar.tsx          # Navigation sidebar
│   └── lib/                 # Utilities (future)
├── public/                  # Static assets
└── README.md               # This file
```

## 🎨 Design System

### Color Scheme
- **Primary**: Blue gradient (from-blue-900 to-blue-700)
- **Glass Cards**: White/10 opacity with backdrop blur
- **Text**: White primary, blue-200 secondary
- **Accents**: Category-based colors (purple, green, blue, yellow)

### Components
- **Glass Cards**: Translucent containers with backdrop blur
- **Sidebar Navigation**: Icon + text navigation with active states
- **Search Integration**: Global search with type filtering
- **Responsive Grid**: Adaptive layouts for different screen sizes

## 🔧 Configuration

### Environment Variables
No environment variables required for local development.

### Data Sources
Currently using mock data. In a production environment, this would connect to:
- File system for reading workspace files
- Session history APIs for conversation data
- OpenClaw memory search for semantic search

## 📚 Usage

### Navigation
- **Dashboard**: Overview of system stats and recent activity
- **Memory Files**: Access to MEMORY.md and daily memory files
- **Notes & Docs**: Categorized view of all workspace documentation
- **Conversations**: Searchable history of all interactions
- **Search All**: Universal search across all content types

### Search Functionality
- Global search bar in header
- Type-specific filtering (Memory, Notes, Conversations, Daily)
- Semantic search with relevance scoring
- Highlighted search terms in results

### File Management
- View file previews and metadata
- Direct editing links (future integration)
- Category-based organization
- Size and modification tracking

## 🚧 Future Enhancements

### Planned Features
- **Real File System Integration**: Direct file reading and editing
- **Live Updates**: Real-time file change detection
- **Advanced Search**: Full semantic search with embeddings
- **Export Functions**: PDF/markdown export capabilities
- **Collaboration**: Multi-user access and sharing
- **Mobile App**: React Native companion app
- **Voice Integration**: TTS/STT for hands-free operation

### Technical Improvements
- **Database Integration**: Persistent storage for metadata
- **Caching Layer**: Improved performance for large datasets
- **API Integration**: REST/GraphQL APIs for data access
- **Authentication**: User management and security
- **Backup System**: Automated backups and version control

## 🛠 Development

### Requirements
- Node.js 18+
- npm 9+

### Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Contributing
This is Connor's personal knowledge management system. Modifications should align with his workflow preferences and real estate business needs.

## 📄 License

Private project for Connor Patton's personal use.

## 🏠 Integration with Jarvis

This second brain system is designed to integrate with the Jarvis AI assistant workspace:

- **Workspace Path**: `/home/connor_patton/.openclaw/workspace`
- **Memory Files**: Automatic detection of MEMORY.md and memory/*.md
- **Configuration**: Reads from AGENTS.md, SOUL.md, USER.md, etc.
- **Real Estate Focus**: Optimized for wholesaling and investment workflows

---

Built with ❤️ for Connor's real estate empire.
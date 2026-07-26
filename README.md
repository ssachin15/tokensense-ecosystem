# TokenSense Ecosystem

A complete system for LLM API optimization with three integrated sub-projects.

## 🎯 Overview

TokenSense Ecosystem is a three-tier solution for reducing LLM API costs:

1. **Sub-project 1 - Token Middleware** - Track and visualize API token usage in real-time
2. **Sub-project 2 - RAG Processor** - Reduce input tokens via smart document retrieval
3. **Sub-project 3 - Context Manager** - Compress conversation history to save tokens

## 📁 Project Structure

tokensense-ecosystem/
├── sub-project-1-middleware/ # Token tracking dashboard
│ ├── backend/ # Express + MongoDB
│ └── frontend/ # React + Recharts
├── sub-project-2-rag/ # Document Q&A system
│ ├── backend/ # Express + MongoDB + Embeddings
│ └── frontend/ # React + UI
├── sub-project-3-context/ # Chat with auto-compression
│ ├── backend/ # Express + MongoDB + Summarization
│ └── frontend/ # React + Chat UI
└── landing/ # Marketing homepage


## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Anthropic API key
- Google Gemini API key

### Setup Each Project

**Sub-project 1:**
```bash
cd sub-project-1-middleware/backend && npm install
cd ../frontend && npm install
```

**Sub-project 2:**
```bash
cd sub-project-2-rag/backend && npm install
cd ../frontend && npm install
```

**Sub-project 3:**
```bash
cd sub-project-3-context/backend && npm install
cd ../frontend && npm install
```

### Run Locally

Terminal 1 (Backend 1):
```bash
cd sub-project-1-middleware/backend
npm run dev  # runs on port 4000
```

Terminal 2 (Frontend 1):
```bash
cd sub-project-1-middleware/frontend
npm run dev  # runs on port 5173
```

(Repeat for other projects on different ports)

## 📊 Architecture

Each sub-project follows the same architecture:
- **Backend**: Node.js + Express + MongoDB + LLM APIs
- **Frontend**: React + Vite + Tailwind CSS + TanStack Query
- **Real-time communication**: REST API with token tracking

## 🔗 Features

### Sub-project 1: Token Middleware
- Real-time API call tracking
- Cost calculation by model
- Usage analytics dashboard
- Monthly budget controls

### Sub-project 2: RAG Processor
- PDF document upload
- Intelligent chunking
- Vector embeddings
- Semantic search & retrieval
- Grounded Q&A with source citations

### Sub-project 3: Context Manager
- Multi-turn conversation tracking
- Automatic message compression
- Token savings visualization
- Conversation persistence

## 🛠 Tech Stack

**Backend:**
- Express.js
- MongoDB / Mongoose
- Anthropic Claude API
- Google Gemini API

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- TanStack Query
- Recharts

## 📈 Token Optimization Impact

Combined, these three projects can reduce LLM API costs by **60-80%**:
- Sub-1: Visibility into token usage
- Sub-2: 30-50% reduction via smart retrieval
- Sub-3: 20-40% reduction via compression

## 📝 License

MIT

## 👤 Author

Sachin Singh

---

**For detailed documentation, see each sub-project's README.md**

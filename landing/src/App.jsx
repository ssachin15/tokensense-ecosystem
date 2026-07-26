export default function App() {
  const projects = [
    {
      id: 1,
      title: "Token Middleware",
      description: "Real-time API token tracking with analytics dashboard",
      features: ["Token counting", "Cost calculation", "Usage charts", "Budget controls"],
      color: "from-blue-500 to-blue-600",
      link: "http://localhost:5173",
    },
    {
      id: 2,
      title: "RAG Processor",
      description: "Smart document retrieval to reduce input tokens",
      features: ["PDF upload", "Vector embeddings", "Semantic search", "Grounded Q&A"],
      color: "from-green-500 to-green-600",
      link: "http://localhost:5174",
    },
    {
      id: 3,
      title: "Context Manager",
      description: "Automatic conversation compression for long chats",
      features: ["Message tracking", "Auto-compression", "Token savings", "Chat UI"],
      color: "from-purple-500 to-purple-600",
      link: "http://localhost:5175",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold mb-4">TokenSense Ecosystem</h1>
          <p className="text-xl text-gray-400">
            Complete LLM API optimization system — reduce costs by 60-80%
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="https://github.com/yourusername/tokensense-ecosystem"
              className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-gray-100"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-slate-600 transition"
            >
              <div className={`bg-gradient-to-r ${project.color} h-2 rounded mb-6`}></div>
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-6">{project.description}</p>
              
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-2">Features:</p>
                <ul className="space-y-1">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-300 flex items-center">
                      <span className="mr-2">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={project.link}
                className="block w-full bg-slate-700 hover:bg-slate-600 text-center py-2 rounded font-semibold transition"
              >
                Launch →
              </a>
            </div>
          ))}
        </div>

        {/* Impact */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-12 text-center">
          <h2 className="text-3xl font-bold mb-8">Token Savings Impact</h2>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <p className="text-5xl font-bold text-blue-400">30-50%</p>
              <p className="text-gray-400 mt-2">Saved via RAG Retrieval</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-green-400">20-40%</p>
              <p className="text-gray-400 mt-2">Saved via Compression</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-purple-400">60-80%</p>
              <p className="text-gray-400 mt-2">Total Optimization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

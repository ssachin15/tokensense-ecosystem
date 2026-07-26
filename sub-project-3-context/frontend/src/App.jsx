import { useState, useEffect } from "react";
import ChatInterface from "./components/ChatInterface";

export default function App() {
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);

  const createConversation = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "test-user",
          title: `Chat ${new Date().toLocaleDateString()}`,
        }),
      });

      if (!response.ok) throw new Error("Failed to create conversation");

      const data = await response.json();
      setConversationId(data._id);
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    createConversation();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Context Manager
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Chat with automatic conversation compression to save tokens
        </p>

        {conversationId ? (
          <ChatInterface conversationId={conversationId} />
        ) : loading ? (
          <p className="text-center text-gray-600">Creating conversation...</p>
        ) : (
          <button
            onClick={createConversation}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Start New Chat
          </button>
        )}
      </div>
    </div>
  );
}

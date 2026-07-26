import { useState, useEffect, useRef } from "react";

export default function ChatInterface({ conversationId }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [tokensSaved, setTokensSaved] = useState(0);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const messageContent = input.trim();
        setLoading(true);
        setInput("");

        try {
            const response = await fetch(`/api/conversations/${conversationId}/messages`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    role: "user",
                    content: messageContent,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `Server returned status ${response.status}`);
            }

            const data = await response.json();
            setMessages(data.conversation.messages || []);
            setTokensSaved(data.tokensSaved ?? data.conversation.totalTokensSaved ?? 0);
        } catch (err) {
            alert("Error sending message: " + err.message);
            setInput(messageContent);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="w-full bg-slate-800/90 backdrop-blur border border-slate-700 rounded-2xl shadow-2xl p-4 sm:p-6 flex flex-col">
            {/* Tokens Saved Green Display Box */}
            <div className="mb-5 p-4 bg-emerald-950/60 border border-emerald-500/40 rounded-xl shadow-inner">
                <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-semibold text-sm sm:text-base">
                        Tokens Saved by Compression:
                    </span>
                    <span className="text-2xl font-bold text-emerald-300 font-mono">
                        {tokensSaved}
                    </span>
                </div>
                <p className="text-xs text-emerald-400/75 mt-1">
                    Automatic context compression compresses older messages when conversation history grows.
                </p>
            </div>

            {/* Messages Display Window */}
            <div className="h-96 overflow-y-auto bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 mb-4 space-y-3.5 scrollbar-thin scrollbar-thumb-slate-700">
                {messages.length === 0 ? (
                    <div className="h-full flex items-center justify-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Type a message below to start the conversation.
                        </p>
                    </div>
                ) : (
                    messages.map((msg, idx) => {
                        const isUser = msg.role === "user";
                        const isSystem = msg.role === "system";

                        return (
                            <div
                                key={idx}
                                className={`flex flex-col ${
                                    isUser
                                        ? "items-end"
                                        : isSystem
                                        ? "items-center"
                                        : "items-start"
                                }`}
                            >
                                <div
                                    className={`px-4 py-2.5 rounded-2xl max-w-[85%] sm:max-w-[75%] shadow-sm ${
                                        isUser
                                            ? "bg-blue-600 text-white rounded-br-none"
                                            : isSystem
                                            ? "bg-slate-700/80 text-slate-300 text-xs italic rounded-lg text-center border border-slate-600/50 my-1"
                                            : "bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-none"
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-3 mb-1">
                                        <span className="font-semibold text-xs tracking-wider uppercase opacity-80">
                                            {msg.role}
                                        </span>
                                        {msg.tokens !== undefined && (
                                            <span className="text-[10px] opacity-60 font-mono">
                                                {msg.tokens} tokens
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                        {msg.content}
                                    </p>
                                    {msg.isSummarized && (
                                        <span className="text-[11px] text-emerald-400 font-mono mt-1 block">
                                            [Compressed Message]
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
                {loading && (
                    <div className="flex items-center space-x-2 text-slate-400 text-sm p-2">
                        <svg
                            className="animate-spin h-4 w-4 text-blue-500"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            ></circle>
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                        </svg>
                        <span>Processing response...</span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="flex gap-2">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message... (Press Enter to send, Shift+Enter for new line)"
                    rows={2}
                    className="flex-1 p-3 bg-slate-900 border border-slate-700 text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder-slate-500 text-sm"
                />
                <button
                    onClick={sendMessage}
                    disabled={loading || !input.trim()}
                    className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center min-w-[100px] h-auto shadow-md"
                >
                    {loading ? (
                        <div className="flex items-center space-x-2">
                            <svg
                                className="animate-spin h-4 w-4 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                            </svg>
                            <span>Sending</span>
                        </div>
                    ) : (
                        "Send"
                    )}
                </button>
            </div>

            {/* Tip Notice without any emojis */}
            <p className="text-xs text-slate-400 mt-4 text-center">
                Tip: After 10+ messages, older ones will be auto-compressed.
            </p>
        </div>
    );
}
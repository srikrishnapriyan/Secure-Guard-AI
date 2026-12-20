import { useState, useEffect } from 'react';

// Define the shape of our message history and props
interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatSectionProps {
  scanResult: any | null;
}

export function ChatSection({ scanResult }: ChatSectionProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 🔥 THE FIX: Clear the chat history automatically when a new URL is scanned
  useEffect(() => {
    setMessages([]);
  }, [scanResult?.url]); 

  const sendMessage = async () => {
    if (!input.trim()) return;

    // 1. Add user's new message to the local history
    const newHistory: Message[] = [...messages, { role: 'user', content: input }];
    setMessages(newHistory);
    setInput('');
    setIsLoading(true);

    try {
      // 2. Send the ENTIRE history and the current scan data to the backend
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: newHistory,
          scanContext: scanResult 
        }),
      });

      const data = await response.json();

      // 3. Add the AI's reply to the history
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [...prev, { role: 'assistant', content: "⚠️ Could not connect to chat server." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700">
      <h3 className="text-xl font-semibold mb-4">Ask SafeGuard AI</h3>
      
      {/* Chat Window */}
      <div className="h-64 overflow-y-auto mb-4 p-4 bg-[#0f172a] rounded-lg border border-slate-800 space-y-4">
        {messages.length === 0 && (
          <p className="text-slate-400 text-center mt-20">Ask a question about cybersecurity or the current scan...</p>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-lg p-3 ${
              msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-200'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="text-slate-400 text-sm animate-pulse">SafeGuard AI is typing...</div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Why did this site get blocked?"
          className="flex-1 bg-[#0f172a] border border-slate-600 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
          disabled={isLoading}
        />
        <button
          onClick={sendMessage}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}
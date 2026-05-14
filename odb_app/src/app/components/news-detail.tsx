import { useState, useRef, useEffect } from "react";
import { Send, User, Bot, Paperclip, Search } from "lucide-react";

export function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! How can I help you with your banking needs today?",
      sender: "bot",
      time: "10:00 AM",
    },
    {
      id: 2,
      text: "I have a question about my recent loan status.",
      sender: "user",
      time: "10:01 AM",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: input,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setInput("");

    // Simulate Bot Response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "I've checked your account. Your business loan for $5,000.00 was approved on Feb 15. Is there anything specific you'd like to know about it?",
          sender: "bot",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header - Styled to match History Page */}
      <div className="bg-primary px-6 py-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl text-white font-semibold">Support Chat</h1>
          <Search className="text-white/80 w-5 h-5" />
        </div>
        
        {/* Status Chip */}
        <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full border border-white/30">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-white text-xs font-medium">AI Assistant Online</span>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
              {/* Avatar Icon */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.sender === "user" ? "bg-primary text-white" : "bg-blue-100 text-primary"
              }`}>
                {msg.sender === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>

              {/* Message Bubble */}
              <div>
                <div
                  className={`p-4 rounded-2xl shadow-sm ${
                    msg.sender === "user"
                      ? "bg-primary text-white rounded-tr-none"
                      : "bg-card text-foreground rounded-tl-none border border-border"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
                <p className={`text-[10px] mt-1 text-muted-foreground font-medium ${
                  msg.sender === "user" ? "text-right" : "text-left"
                }`}>
                  {msg.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-card border-t border-border mb-16 md:mb-0">
        <form 
          onSubmit={handleSendMessage}
          className="flex items-center gap-2 bg-muted rounded-full px-4 py-2 max-w-4xl mx-auto shadow-inner"
        >
          <button type="button" className="text-muted-foreground hover:text-primary transition-colors">
            <Paperclip size={20} />
          </button>
          
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-transparent border-none py-2 px-2 text-sm focus:ring-0 outline-none"
          />
          
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2 bg-primary text-white rounded-full hover:opacity-90 disabled:opacity-50 transition-all shadow-md"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
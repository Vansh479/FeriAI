import { useState, useRef, useEffect } from 'react';
import { Send, Mic } from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    content: 'What’s a good way to start building an emergency fund?',
    timestamp: new Date(),
  },
  {
    id: '2',
    role: 'bot',
    content: 'A common approach is to save 3–6 months of essential expenses in a high-yield savings account. Start by setting a monthly goal (e.g. 10–20% of income) and automate transfers so you save before spending.',
    timestamp: new Date(),
  },
  {
    id: '3',
    role: 'user',
    content: 'How much should I invest in index funds vs keep in cash?',
    timestamp: new Date(),
  },
  {
    id: '4',
    role: 'bot',
    content: 'It depends on your timeline and risk tolerance. Keep 3–6 months in cash for emergencies, then invest the rest for long-term goals (e.g. retirement) in low-cost index funds. A simple rule: only invest money you won’t need for at least 5 years.',
    timestamp: new Date(),
  },
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const newMsg: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col bg-slate-50 dark:bg-primary">
      {/* Message history */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`
                  max-w-[85%] rounded-2xl px-4 py-3 shadow-sm
                  ${msg.role === 'user'
                    ? 'bg-accent text-white rounded-br-md'
                    : 'bg-white dark:bg-secondary text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 rounded-bl-md'
                  }
                `}
              >
                <p className="text-sm sm:text-base whitespace-pre-wrap break-words">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area (fixed at bottom) */}
      <div className="shrink-0 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-secondary px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-end gap-2">
          <div className="flex-1 relative flex items-end rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-primary focus-within:ring-2 focus-within:ring-accent/50 focus-within:border-accent">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your finances..."
              rows={1}
              className="w-full resize-none bg-transparent px-4 py-3 pr-12 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none min-h-[48px] max-h-32"
            />
            <button
              type="button"
              className="absolute right-2 bottom-2 p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-accent transition-colors"
              aria-label="Voice input"
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleSend}
            className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-accent text-white hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
            disabled={!input.trim()}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

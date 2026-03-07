import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import StockChart from './StockChart';
import { useChat, type ChatMessage } from '../hooks/useChat';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    content: "What's a good way to start building an emergency fund?",
    timestamp: new Date(),
  },
  {
    id: '2',
    role: 'bot',
    content:
      'A common approach is to save 3–6 months of essential expenses in a high-yield savings account. Start by setting a monthly goal (e.g. 10–20% of income) and automate transfers so you save before spending.',
    timestamp: new Date(),
    hasChart: false,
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
    content:
      "It depends on your timeline and risk tolerance. Keep 3–6 months in cash for emergencies, then invest the rest for long-term goals (e.g. retirement) in low-cost index funds. A simple rule: only invest money you won't need for at least 5 years.",
    timestamp: new Date(),
    hasChart: true,
  },
];

export default function ChatInterface() {
  const { messages, sendMessage, isLoading } = useChat(INITIAL_MESSAGES);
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
    if (!trimmed || isLoading) return;
    setInput('');
    sendMessage(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showChart = (msg: ChatMessage) =>
    msg.role === 'bot' && (msg.hasChart === true || Boolean(msg.chartData));

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-gpt-dark">
      <div className="flex-1 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`w-full ${
              msg.role === 'user' ? 'bg-gpt-dark' : 'bg-gpt-light'
            }`}
          >
            <div className="max-w-3xl mx-auto px-4 py-6 flex gap-4">
              <div
                className={`shrink-0 w-8 h-8 rounded-md flex items-center justify-center text-sm font-medium ${
                  msg.role === 'user'
                    ? 'bg-gpt-blue text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {msg.role === 'user' ? 'U' : 'F'}
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <p className="text-gray-100 text-[15px] leading-7 whitespace-pre-wrap break-words">
                  {msg.content}
                </p>
                {showChart(msg) && (
                  <div className="mt-4">
                    {msg.chartData ? (
                      <StockChart
                        symbol={msg.chartData.symbol}
                        price={msg.chartData.price}
                        changePercent={msg.chartData.change_percent}
                      />
                    ) : (
                      <StockChart />
                    )}
                  </div>
                )}
                {msg.role === 'bot' && msg.sources && msg.sources.length > 0 && (
                  <p className="mt-2 text-xs text-gray-500">
                    Sources: {msg.sources.join(', ')}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="shrink-0 px-4 pb-6 pt-2 bg-gpt-dark">
        <div className="max-w-3xl mx-auto">
          <div className="relative flex items-end rounded-xl bg-gray-700/50 border border-gray-600 shadow-lg focus-within:border-gray-500 focus-within:shadow-gray-900/20 transition-shadow">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Finance Chat..."
              rows={1}
              className="w-full resize-none bg-transparent px-4 py-3 pr-14 text-gray-100 placeholder-gray-500 focus:outline-none min-h-[52px] max-h-[200px] text-[15px] leading-6"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 bottom-2 flex items-center justify-center w-9 h-9 rounded-lg bg-gpt-blue text-white hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-center text-xs text-gray-500 mt-2">
            Finance Chat can make mistakes. Check important info.
          </p>
        </div>
      </div>
    </div>
  );
}

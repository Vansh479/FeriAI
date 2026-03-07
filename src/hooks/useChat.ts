import { useState, useCallback } from 'react';

const API_URL = 'http://localhost:8000/api/chat';

/** Chart data returned by the backend (snake_case). */
export interface ChartData {
  symbol: string;
  price: number;
  change_percent: number;
  volume?: number | null;
  currency: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
  hasChart?: boolean;
  chartData?: ChartData;
  sources?: string[];
}

interface ChatResponse {
  role: string;
  content: string;
  chartData?: ChartData | null;
  sources?: string[];
}

function createId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useChat(initialMessages: ChatMessage[] = []) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data: ChatResponse = await res.json();
      const botMessage: ChatMessage = {
        id: createId(),
        role: 'bot',
        content: data.content ?? 'No response from server.',
        timestamp: new Date(),
        hasChart: Boolean(data.chartData),
        chartData: data.chartData ?? undefined,
        sources: data.sources ?? undefined,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: createId(),
        role: 'bot',
        content: 'Error: Could not connect to server.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  return { messages, sendMessage, isLoading };
}

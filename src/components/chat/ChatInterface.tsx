'use client';

import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatInterface() {
  const { data: session } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (session?.user) {
      fetchChatHistory();
    }
  }, [session]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchChatHistory = async () => {
    try {
      const response = await fetch('/api/chat');
      const data = await response.json();
      setMessages(data.messages || []);
      setConversationId(data.conversationId);
    } catch (error) {
      console.error('Chat history fetch error:', error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');

    // Kullanıcı mesajını ekle
    const newUserMessage: Message = {
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          conversationId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setConversationId(data.conversationId);
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      console.error('Send message error:', error);
      let errorText = 'Üzgünüm, bir hata oluştu. ';
      
      if (error?.message?.includes('API key')) {
        errorText += 'OpenAI API anahtarı geçersiz veya tanımlı değil. Lütfen .env.local dosyasını kontrol edin.';
      } else if (error?.message?.includes('quota')) {
        errorText += 'OpenAI API kotanız dolmuş olabilir. Hesabınızı kontrol edin.';
      } else if (error?.message?.includes('network')) {
        errorText += 'İnternet bağlantınızı kontrol edin.';
      } else {
        errorText += 'Lütfen tekrar deneyin veya daha sonra tekrar deneyin.';
      }
      
      const errorMessage: Message = {
        role: 'assistant',
        content: errorText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (!session) {
    return (
      <Card className="text-center py-8">
        <div className="mb-4">
          <span className="text-4xl">🔒</span>
        </div>
        <p className="text-gray-800 font-semibold mb-2">
          Yapay zeka asistanımızla sohbet etmek için lütfen giriş yapın.
        </p>
        <p className="text-gray-600 text-sm mb-4">
          Giriş yaptıktan sonra bu alanda mesaj yazabileceksiniz.
        </p>
        <a 
          href="/login" 
          className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          Giriş Yap
        </a>
      </Card>
    );
  }

  return (
    <Card className="h-[600px] flex flex-col">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <h3 className="text-xl font-semibold mb-2">
              Merhaba! Ben Besin Bilgini 👋
            </h3>
            <p className="text-sm">
              Size beslenme ve diyet konularında yardımcı olabilirim. Ne öğrenmek
              istersiniz?
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[70%] rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Bir soru sorun..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          disabled={loading}
        />
        <Button type="submit" disabled={loading || !input.trim()}>
          Gönder
        </Button>
      </form>
    </Card>
  );
}


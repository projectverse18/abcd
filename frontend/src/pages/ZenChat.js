import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../App';
import { Send, Sparkles } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ZenChat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(`session_${Date.now()}`);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    setMessages([
      { role: 'assistant', message: 'Welcome to ZenChat. I am your spiritual companion, here to guide you on your journey to inner peace. How may I support you today?' }
    ]);
  }, []);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', message: userMessage }]);
    setLoading(true);

    try {
      const response = await axios.post(`${API}/chat/send`, {
        user_id: user.uid,
        session_id: sessionId,
        message: userMessage
      });

      setMessages(prev => [...prev, { role: 'assistant', message: response.data.response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', message: 'I apologize, but I am having trouble connecting. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Cinzel Display' }} data-testid="zenchat-title">
            ZenChat AI
          </h1>
          <p className="text-lg text-white/70">Your spiritual companion powered by AI</p>
        </div>

        <div className="glass rounded-3xl overflow-hidden" data-testid="chat-container">
          <div className="h-[600px] overflow-y-auto p-6 space-y-4" data-testid="messages-container">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`} data-testid={`message-${index}`}>
                <div className={`max-w-[80%] ${msg.role === 'user' ? 'chat-user' : 'chat-ai'} p-4`}>
                  {msg.role === 'assistant' && <Sparkles className="w-4 h-4 inline mr-2 text-[#00FFC6]" />}
                  <span>{msg.message}</span>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="chat-ai p-4">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-[#00FFC6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-[#00FFC6] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-[#00FFC6] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your question..."
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white"
                data-testid="chat-input"
              />
              <button onClick={handleSend} disabled={loading || !input.trim()} className="btn-primary px-6" data-testid="send-button">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZenChat;

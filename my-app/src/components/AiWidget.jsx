import React, { useState, useRef, useEffect } from 'react';
import { FaTimes, FaPaperPlane, FaSpinner } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY || (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY);

const PORTFOLIO_CONTEXT = `
You are Nouhaila's AI Assistant for her developer portfolio.
Nouhaila is a Full Stack Web Developer skilled in React, Laravel, Node.js, MySQL, MongoDB, Tailwind CSS, and Bootstrap.
Answer short, helpful, and friendly responses in the user's language.
`;

export default function AiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "👋 Hi! I'm Nouhaila's AI Assistant. How can I help you explore her portfolio?"
    }
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');

    const updatedMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      // استعمال gemini-2.5-flash المباشر
      const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  { text: `${PORTFOLIO_CONTEXT}\n\nUser question: ${userText}` }
                ]
              }
            ]
          })
        }
      );

      const data = await response.json();

      if (data.error) {
        console.error('Gemini API Error:', data.error);
        
        // إمكانية التجربة بموديل احتياطي إذا رجع خطأ
        setMessages([
          ...updatedMessages,
          { sender: 'ai', text: `⚠️ Error: ${data.error.message}` }
        ]);
      } else {
        const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";
        setMessages([...updatedMessages, { sender: 'ai', text: aiReply }]);
      }
    } catch (error) {
      console.error('Network Error:', error);
      setMessages([
        ...updatedMessages,
        { sender: 'ai', text: "⚠️ Network error. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-[#120924]/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[420px] transition-all">
          
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 flex justify-between items-center text-white shrink-0">
            <div className="flex items-center gap-2 font-semibold text-sm">
              <HiSparkles className="text-yellow-300 text-base" />
              <span>Nouhaila's AI Assistant</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition"
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-4 text-xs text-gray-200 space-y-3 flex-grow overflow-y-auto">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-purple-600 text-white rounded-br-none' 
                      : 'bg-purple-950/60 border border-purple-500/20 text-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-purple-950/60 border border-purple-500/20 p-3 rounded-2xl flex items-center gap-2 text-purple-300">
                  <FaSpinner className="animate-spin text-xs" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-3 border-t border-purple-500/20 flex gap-2 shrink-0 bg-black/20">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about my skills or projects..." 
              className="w-full bg-black/50 text-xs text-white px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="bg-purple-600 hover:bg-purple-500 text-white px-3.5 py-2.5 rounded-xl transition flex items-center justify-center disabled:opacity-50"
            >
              <FaPaperPlane className="text-xs" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group flex items-center justify-center p-1 rounded-full transition-transform active:scale-95"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 blur-md opacity-70 group-hover:opacity-100 animate-pulse transition"></div>

        <div className="relative w-14 h-14 rounded-full bg-[#0a0518] border border-purple-500/40 flex items-center justify-center shadow-xl">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-300 p-[1px] flex items-center justify-center shadow-inner">
            <div className="w-full h-full bg-[#180e2e] rounded-[15px] flex items-center justify-center">
              <span className="text-white font-extrabold text-xs tracking-wider group-hover:scale-110 transition-transform">
                AI
              </span>
            </div>
          </div>

          <span className="absolute bottom-1 right-2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_8px_#ffffff] animate-ping"></span>
          <span className="absolute bottom-1 right-2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_8px_#ffffff]"></span>
        </div>
      </button>

    </div>
  );
}
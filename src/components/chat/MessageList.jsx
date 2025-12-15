import React, { useRef, useEffect } from 'react';
import { Bot } from 'lucide-react';

export const MessageList = ({ messages }) => {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950">
      {messages.map((msg) => (
        <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
          <div className={`max-w-[70%] p-3.5 rounded-2xl shadow-sm text-sm border ${
            msg.sender === 'user' 
              ? 'bg-slate-900 border-slate-800 text-slate-200 rounded-tl-none' 
              : msg.isAi 
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-transparent text-white rounded-tr-none' 
                : 'bg-slate-800 border-slate-700 text-white rounded-tr-none'
          }`}>
            {msg.isAi && (
              <div className="text-[10px] opacity-75 mb-1 flex items-center gap-1 font-medium border-b border-white/20 pb-1">
                <Bot size={10}/> IA Júlia
              </div>
            )}
            <p className="leading-relaxed">{msg.text}</p>
            <div className={`text-[10px] text-right mt-1 opacity-60`}>
              {msg.time}
            </div>
          </div>
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
};

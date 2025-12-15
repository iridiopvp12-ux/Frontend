import React from 'react';
import { Search, Bot, User } from 'lucide-react';

export const ChatSidebar = ({ contacts, selectedChatId, onSelectChat }) => {
  return (
    <div className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col flex-shrink-0">
      <div className="p-4 border-b border-slate-800">
        <h2 className="font-bold text-slate-200 text-lg mb-3">Conversas</h2>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="w-full bg-slate-950 border border-slate-800 pl-9 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:border-violet-500 text-slate-300 placeholder:text-slate-600" 
          />
        </div>
      </div>
      <div className="overflow-y-auto flex-1 custom-scrollbar">
        {contacts.map((contact) => (
          <div 
            key={contact.id} 
            onClick={() => onSelectChat(contact.id)} 
            className={`p-4 border-b border-slate-800/50 cursor-pointer hover:bg-slate-800/50 transition group ${selectedChatId === contact.id ? 'bg-violet-900/10 border-l-4 border-l-violet-500' : 'border-l-4 border-l-transparent'}`}
          >
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-300 font-bold text-sm border border-slate-700">
                {contact.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className={`font-semibold text-sm truncate ${selectedChatId === contact.id ? 'text-violet-200' : 'text-slate-300'}`}>
                    {contact.name}
                  </span>
                  <span className="text-[10px] text-slate-500">{contact.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate mb-1 group-hover:text-slate-400 transition">
                  {contact.lastMsg}
                </p>
                
                {/* Status Badge */}
                <div className="flex items-center gap-1">
                    {contact.isAiActive ? (
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded flex items-center gap-1 w-max">
                            <Bot size={10}/> IA
                        </span>
                    ) : (
                        <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded flex items-center gap-1 w-max">
                            <User size={10}/> MANUAL
                        </span>
                    )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

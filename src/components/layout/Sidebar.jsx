import React from 'react';
import { MessageSquare, Ticket, Users, LogOut, Bot, Settings } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const NavItem = ({ id, icon: Icon, label }) => (
    <button 
      onClick={() => setActiveTab(id)}
      title={label}
      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group relative ${
        activeTab === id 
          ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/50' 
          : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <Icon size={22} strokeWidth={2} />
      <span className="absolute left-14 bg-slate-800 text-slate-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none z-50 border border-slate-700">
        {label}
      </span>
    </button>
  );

  return (
    <div className="w-[80px] bg-slate-950 border-r border-slate-900 flex flex-col items-center py-6 h-screen flex-shrink-0 z-50">
      {/* Brand */}
      <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold mb-8 shadow-lg shadow-violet-900/20">
        <Bot size={28} />
      </div>

      {/* Nav */}
      <div className="flex flex-col gap-4 w-full px-4 items-center flex-1">
        <NavItem id="chat" icon={MessageSquare} label="Atendimento" />
        <NavItem id="tickets" icon={Ticket} label="Chamados" />
        <NavItem id="users" icon={Users} label="Equipe" />
        <div className="h-px w-8 bg-slate-900 my-2"></div>
        <NavItem id="admin" icon={Settings} label="Configurações" />
      </div>

      {/* Footer */}
      <div className="mt-auto px-4">
        <button 
          onClick={onLogout}
          className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition"
          title="Sair"
        >
          <LogOut size={20} />
        </button>
      </div>
    </div>
  );
};

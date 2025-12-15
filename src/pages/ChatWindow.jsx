import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChatSidebar } from '../components/chat/ChatSidebar';
import { MessageList } from '../components/chat/MessageList';
import { Bot, User, MoreVertical, Send, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/Button';

const ChatWindow = () => {
  const { contacts, API_URL } = useApp();
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [showRightPanel, setShowRightPanel] = useState(false);

  const activeContact = contacts.find(c => c.id === selectedChatId);

  // Poll messages
  useEffect(() => {
    if (!selectedChatId) return;
    const fetchMessages = async () => {
      try {
        const res = await fetch(`${API_URL}/messages/${selectedChatId}`);
        const data = await res.json();
        if (!Array.isArray(data)) return;
        
        const formattedMessages = data.map(m => ({
          id: m.id,
          text: m.content,
          sender: m.fromMe ? 'agent' : 'user', 
          isAi: m.isAi,
          time: new Date(m.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }));
        
        // Simple diff to avoid re-renders if same
        setMessages(prev => { 
            if (prev.length !== formattedMessages.length) return formattedMessages; 
            return prev; 
        });
      } catch (error) { console.error("Erro API Mensagens", error); }
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 2000); 
    return () => clearInterval(interval);
  }, [selectedChatId, API_URL]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !selectedChatId) return;
    const textToSend = inputText;
    setInputText('');
    
    // Optimistic UI
    const optimisticMsg = { 
        id: Date.now(), text: textToSend, sender: 'agent', isAi: false, 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    };
    setMessages(prev => [...prev, optimisticMsg]);

    try {
      await fetch(`${API_URL}/send`, { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ contactId: selectedChatId, text: textToSend }) 
      });
    } catch (error) { 
        console.error(error);
        alert("Erro ao enviar mensagem"); 
    }
  };

  const toggleAi = async () => {
      if(!activeContact) return;
      // Optimistic update would require updating AppContext or local state override
      await fetch(`${API_URL}/contacts/${selectedChatId}/toggle-ai`, { 
          method: 'POST', headers: { 'Content-Type': 'application/json' }, 
          body: JSON.stringify({ isAiActive: !activeContact.isAiActive }) 
      });
      // Context will update on next poll
  };

  return (
    <div className="flex h-full overflow-hidden bg-slate-950 text-slate-200">
      <ChatSidebar contacts={contacts} selectedChatId={selectedChatId} onSelectChat={setSelectedChatId} />
      
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
        {selectedChatId && activeContact ? (
            <>
                {/* Header */}
                <div className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 shadow-sm z-10">
                    <div className="flex flex-col">
                        <h2 className="font-bold text-slate-100">{activeContact.name}</h2>
                        <span className="text-xs text-slate-500">{activeContact.id}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={toggleAi} 
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition text-xs font-bold ${
                                activeContact.isAiActive 
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20'
                            }`}
                        >
                            {activeContact.isAiActive ? <><Bot size={16}/> IA ATIVA</> : <><User size={16}/> MANUAL</>}
                        </button>
                        <button onClick={() => setShowRightPanel(!showRightPanel)} className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition">
                            <MoreVertical size={18}/>
                        </button>
                    </div>
                </div>

                {/* Messages */}
                <MessageList messages={messages} />

                {/* Input Area */}
                <div className="p-4 bg-slate-900 border-t border-slate-800">
                    <div className="flex gap-3 items-end">
                        <textarea 
                            value={inputText} 
                            onChange={(e) => setInputText(e.target.value)} 
                            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()} 
                            placeholder={activeContact.isAiActive ? "IA ativa. Digite para assumir..." : "Digite sua mensagem..."} 
                            className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 resize-none text-sm placeholder:text-slate-600" 
                            rows={1} 
                        />
                        <Button onClick={handleSendMessage} className="h-[46px] w-[46px] rounded-xl !p-0">
                            <Send size={20} />
                        </Button>
                    </div>
                </div>
            </>
        ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-700">
                <MessageSquare size={64} className="mb-4 opacity-20"/>
                <p>Selecione uma conversa para atender.</p>
            </div>
        )}
      </div>

      {/* Right Panel (Details) */}
      {showRightPanel && selectedChatId && activeContact && (
        <div className="w-80 bg-slate-900 border-l border-slate-800 p-6 flex flex-col h-full animate-in slide-in-from-right shadow-xl z-20">
            <div className="text-center mb-6">
                <div className="w-20 h-20 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-slate-500 border border-slate-700">
                    {activeContact.avatar}
                </div>
                <h3 className="font-bold text-slate-200 text-lg">{activeContact.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{activeContact.id}</p>
            </div>
            
            <div className="space-y-4">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Resumo da IA</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        {activeContact.lastTicketReport 
                            ? (typeof activeContact.lastTicketReport === 'string' ? JSON.parse(activeContact.lastTicketReport).interpretacao : 'Dados inválidos')
                            : 'Nenhum relatório recente.'
                        }
                    </p>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;

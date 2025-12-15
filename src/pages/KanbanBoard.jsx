import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, FileText, X, CheckCircle, MessageSquare, Bot } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { TriageReport } from '../components/kanban/TriageReport';

const KanbanBoard = ({ setActiveTab, setSelectedChatId }) => {
  const { tickets, fetchTickets, API_URL } = useApp();
  const { currentUser } = useAuth();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showCloseInput, setShowCloseInput] = useState(false);
  const [closingNote, setClosingNote] = useState("");

  const columns = [
    { id: 'todo', label: 'Triagem / Entrada', color: 'border-l-red-500', list: tickets.filter(t => t.status === 'todo') },
    { id: 'doing', label: 'Em Atendimento', color: 'border-l-blue-500', list: tickets.filter(t => t.status === 'doing') },
    { id: 'done', label: 'Finalizados', color: 'border-l-green-500', list: tickets.filter(t => t.status === 'done') }
  ];

  const handleTakeOwnership = async () => {
    if(!selectedTicket) return;
    try {
        await fetch(`${API_URL}/tickets/${selectedTicket.id}/assign`, {
            method: 'POST', headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ userId: currentUser.id })
        });
        await fetch(`${API_URL}/contacts/${selectedTicket.contactId}/toggle-ai`, {
            method: 'POST', headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ isAiActive: false })
        });
        fetchTickets();
        setSelectedChatId(selectedTicket.contactId);
        setSelectedTicket(null);
        setActiveTab('chat');
    } catch (e) { alert("Erro ao assumir chamado."); }
  };

  const handleCloseTicket = async () => {
    if(!selectedTicket) return;
    try {
        await fetch(`${API_URL}/tickets/${selectedTicket.id}/close`, {
            method: 'POST', headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ closingNote })
        });
        setShowCloseInput(false);
        setClosingNote("");
        setSelectedTicket(null);
        fetchTickets();
    } catch (e) { alert("Erro ao encerrar."); }
  };

  const handleGoToChat = () => {
    setSelectedChatId(selectedTicket.contactId);
    setActiveTab('chat');
    setSelectedTicket(null);
  }

  return (
    <div className="flex-1 bg-slate-950 p-8 h-full overflow-y-auto flex flex-col relative text-slate-200">
      <h1 className="text-2xl font-bold text-white mb-6">Central de Chamados</h1>
      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <div className="flex gap-6 h-full min-w-[1000px]">
          {columns.map(col => (
            <div key={col.id} className="w-80 flex flex-col">
                <div className="flex justify-between items-center mb-4 px-1">
                    <h3 className="font-bold text-slate-400 text-sm uppercase tracking-wide">{col.label}</h3>
                    <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full border border-slate-700">{col.list.length}</span>
                </div>
                <div className="bg-slate-900/50 p-2 rounded-xl h-full space-y-3 border border-slate-800/50">
                    {col.list.map(ticket => (
                        <div 
                            key={ticket.id} 
                            onClick={() => { setSelectedTicket(ticket); setShowCloseInput(false); }} 
                            className={`bg-slate-900 p-4 rounded-lg shadow-sm border border-slate-800 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-900/10 transition cursor-pointer relative group ${col.color} border-l-4`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] text-slate-500 font-mono bg-slate-950 px-1 rounded">#{ticket.id.slice(0,6)}</span>
                                {ticket.priority === 'high' && <AlertTriangle size={14} className="text-red-500" />}
                            </div>
                            <div className="mb-3">
                                <h4 className="font-bold text-slate-200 text-sm leading-tight">{ticket.contactName || 'Desconhecido'}</h4>
                                <p className="text-sm text-slate-500 mt-1 line-clamp-2">{ticket.title}</p>
                            </div>
                            <div className="flex gap-2">
                                {ticket.department && (
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 uppercase">
                                        {ticket.department.name}
                                    </span>
                                )}
                                {ticket.summary && <div className="flex items-center gap-1 text-xs text-orange-400 font-medium bg-orange-500/10 px-2 py-0.5 rounded"><FileText size={10}/> Relatório IA</div>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          ))}
        </div>
      </div>

      {selectedTicket && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-700 flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900">
                    <span className="bg-violet-500/10 text-violet-400 px-2 py-0.5 rounded text-xs font-bold border border-violet-500/20">Ticket #{selectedTicket.id.slice(0,8)}</span>
                    <button onClick={() => setSelectedTicket(null)} className="p-1 hover:bg-slate-800 rounded-full text-slate-400 transition"><X size={20} /></button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-white mb-1">{selectedTicket.contactName}</h2>
                        <p className="text-slate-400 text-sm">{selectedTicket.title}</p>
                    </div>
                    
                    {selectedTicket.summary ? (
                        <TriageReport report={selectedTicket.summary} />
                    ) : (
                        <div className="text-center py-8 text-slate-600 bg-slate-950 rounded-xl border border-dashed border-slate-800"><Bot size={32} className="mx-auto mb-2 opacity-50"/><p>Ainda sem relatório gerado.</p></div>
                    )}

                    <div className="mt-6 pt-6 border-t border-slate-800 space-y-3">
                        {selectedTicket.status === 'todo' && (
                            <Button onClick={handleTakeOwnership} className="w-full">
                                ✋ Assumir Tratativa e Ir para Chat
                            </Button>
                        )}

                        {selectedTicket.status === 'doing' && !showCloseInput && (
                            <div className="grid grid-cols-2 gap-3">
                                <Button onClick={handleGoToChat} variant="secondary">
                                    <MessageSquare size={16}/> Ir para Chat
                                </Button>
                                <Button onClick={() => setShowCloseInput(true)} variant="success">
                                    <CheckCircle size={16}/> Encerrar
                                </Button>
                            </div>
                        )}

                        {showCloseInput && (
                            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 animate-in fade-in slide-in-from-bottom-2">
                                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Nota de Encerramento (Opcional):</label>
                                <textarea 
                                    value={closingNote} onChange={e => setClosingNote(e.target.value)} 
                                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 p-2 rounded-lg text-sm mb-3 focus:outline-violet-500" 
                                    rows={2} placeholder="Ex: Cliente fechou contrato..." 
                                />
                                <div className="flex gap-2">
                                    <Button onClick={() => setShowCloseInput(false)} variant="ghost" className="flex-1">Cancelar</Button>
                                    <Button onClick={handleCloseTicket} variant="success" className="flex-1">Confirmar</Button>
                                </div>
                            </div>
                        )}

                        {selectedTicket.status === 'done' && (
                            <div className="bg-slate-800 text-slate-400 p-3 rounded-lg text-center text-sm font-medium">
                                Este chamado foi encerrado.
                                {selectedTicket.closingNote && <p className="text-xs mt-1 italic text-slate-500">"{selectedTicket.closingNote}"</p>}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;

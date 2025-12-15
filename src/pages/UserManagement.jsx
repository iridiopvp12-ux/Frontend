import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PlusCircle, Building2, User, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const UserManagement = () => {
  const { API_URL, departments, fetchDepartments } = useApp();
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'AGENT', departmentId: '' });
  const [newDept, setNewDept] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/users`).then(r => r.json()).then(setUsers);
  }, [API_URL]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/users`, { 
        method: 'POST', 
        headers: {'Content-Type': 'application/json'}, 
        body: JSON.stringify(formData) 
    });
    setFormData({ name: '', email: '', password: '', role: 'AGENT', departmentId: '' });
    fetch(`${API_URL}/users`).then(r => r.json()).then(setUsers);
  };

  const handleCreateDept = async () => {
    if(!newDept) return;
    await fetch(`${API_URL}/departments`, { 
        method: 'POST', headers: {'Content-Type': 'application/json'}, 
        body: JSON.stringify({name: newDept}) 
    });
    setNewDept('');
    fetchDepartments();
  };

  return (
    <div className="flex-1 bg-slate-950 p-8 h-full overflow-y-auto text-slate-200">
      <h1 className="text-2xl font-bold text-white mb-6">Gestão de Equipe</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Create User Card */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm">
          <h3 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
            <User size={20} className="text-violet-500"/> Novo Funcionário
          </h3>
          <form onSubmit={handleCreateUser} className="space-y-4">
            <Input 
                placeholder="Nome Completo" 
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required 
            />
            <Input 
                placeholder="Email" 
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required 
            />
            <Input 
                type="password" placeholder="Senha" 
                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required 
            />
            <div className="flex gap-4">
                <select 
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-violet-500"
                    value={formData.departmentId} onChange={e => setFormData({...formData, departmentId: e.target.value})}
                >
                    <option value="">Selecione o Setor...</option>
                    {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <select 
                    className="w-1/3 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-violet-500"
                    value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}
                >
                    <option value="AGENT">Agente</option>
                    <option value="ADMIN">Admin</option>
                </select>
            </div>
            <Button className="w-full">Cadastrar Usuário</Button>
          </form>
        </div>

        {/* Create Department Card */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm h-max">
          <h3 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
            <Building2 size={20} className="text-pink-500"/> Criar Setor
          </h3>
          <div className="flex gap-2 mb-6">
            <Input 
                placeholder="Nome do Setor (ex: Jurídico)" 
                className="flex-1"
                value={newDept} onChange={e => setNewDept(e.target.value)} 
            />
            <Button onClick={handleCreateDept} className="!px-3 bg-pink-600 hover:bg-pink-700 shadow-pink-900/20">
                <PlusCircle size={20}/>
            </Button>
          </div>
          
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Setores Ativos</h4>
            <div className="flex flex-wrap gap-2">
                {departments.map(d => (
                    <span key={d.id} className="bg-slate-950 border border-slate-800 px-3 py-1 rounded-full text-sm text-slate-300 flex items-center gap-1">
                        <Building2 size={12} className="text-slate-500"/> {d.name}
                    </span>
                ))}
                {departments.length === 0 && <span className="text-slate-600 italic text-sm">Nenhum setor cadastrado.</span>}
            </div>
          </div>
        </div>
      </div>

      <h3 className="font-bold text-lg mb-4 text-white">Funcionários Cadastrados</h3>
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-sm text-left">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase text-xs">
                <tr>
                    <th className="p-4">Nome</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Setor</th>
                    <th className="p-4">Função</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
                {users.map(u => (
                    <tr key={u.id} className="hover:bg-slate-800/50 transition">
                        <td className="p-4 font-medium text-slate-200">{u.name}</td>
                        <td className="p-4 text-slate-400">{u.email}</td>
                        <td className="p-4">
                            {u.department ? (
                                <span className="px-2 py-0.5 rounded bg-pink-500/10 text-pink-400 text-xs border border-pink-500/20">
                                    {u.department.name}
                                </span>
                            ) : <span className="text-slate-600">-</span>}
                        </td>
                        <td className="p-4">
                            <span className={`flex items-center gap-1 ${u.role === 'ADMIN' ? 'text-violet-400' : 'text-slate-400'}`}>
                                {u.role === 'ADMIN' && <Shield size={12}/>} {u.role}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;

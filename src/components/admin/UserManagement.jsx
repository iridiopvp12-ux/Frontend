import React, { useState, useEffect } from 'react';
import { PlusCircle, Trash2, Shield, User } from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { Input, Select } from '../ui/Input.jsx';
import { Badge } from '../ui/Badge.jsx';
import { useApp } from '../../context/AppContext.jsx';

export const UserManagement = () => {
    const { API_URL } = useApp();
    const [users, setUsers] = useState([]);
    const [depts, setDepts] = useState([]);
    
    // Forms
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'AGENT', departmentId: '' });
    const [newDeptName, setNewDeptName] = useState('');

    useEffect(() => { fetchData(); }, []);

    const fetchData = () => {
        fetch(`${API_URL}/users`).then(r => r.json()).then(setUsers);
        fetch(`${API_URL}/departments`).then(r => r.json()).then(setDepts);
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            await fetch(`${API_URL}/users`, { 
                method: 'POST', 
                headers: {'Content-Type': 'application/json'}, 
                body: JSON.stringify(newUser) 
            });
            setNewUser({ name: '', email: '', password: '', role: 'AGENT', departmentId: '' });
            fetchData();
        } catch(e) { alert("Erro ao criar usuário"); }
    };

    const handleCreateDept = async () => {
        if(!newDeptName) return;
        try {
            await fetch(`${API_URL}/departments`, { 
                method: 'POST', 
                headers: {'Content-Type': 'application/json'}, 
                body: JSON.stringify({ name: newDeptName }) 
            });
            setNewDeptName('');
            fetchData();
        } catch(e) { alert("Erro ao criar setor"); }
    };

    return (
        <div className="flex-1 bg-slate-950 p-8 h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8">
                 <h1 className="text-3xl font-bold text-slate-100">Gestão de Equipe</h1>
                 <p className="text-slate-500 mt-1">Configure usuários, permissões e setores da empresa</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
                {/* Criar Usuário */}
                <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="font-bold text-slate-200 text-lg mb-6 flex items-center gap-2">
                        <User size={20} className="text-violet-500"/> Novo Colaborador
                    </h3>
                    <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input 
                            required placeholder="Nome Completo" 
                            value={newUser.name} 
                            onChange={e => setNewUser({...newUser, name: e.target.value})} 
                        />
                        <Input 
                            required placeholder="Email Corporativo" 
                            value={newUser.email} 
                            onChange={e => setNewUser({...newUser, email: e.target.value})} 
                        />
                        <Input 
                            required type="password" placeholder="Senha Temporária" 
                            value={newUser.password} 
                            onChange={e => setNewUser({...newUser, password: e.target.value})} 
                        />
                        <div className="flex gap-2">
                            <Select 
                                value={newUser.departmentId} 
                                onChange={e => setNewUser({...newUser, departmentId: e.target.value})}
                                className="flex-1"
                            >
                                <option value="">Selecione o Setor...</option>
                                {depts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                            </Select>
                            <Select 
                                value={newUser.role} 
                                onChange={e => setNewUser({...newUser, role: e.target.value})}
                                className="w-1/3"
                            >
                                <option value="AGENT">Agente</option>
                                <option value="ADMIN">Admin</option>
                            </Select>
                        </div>
                        <div className="md:col-span-2 mt-2">
                            <Button className="w-full">Cadastrar Funcionário</Button>
                        </div>
                    </form>
                </div>

                {/* Criar Setor */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col">
                    <h3 className="font-bold text-slate-200 text-lg mb-6 flex items-center gap-2">
                        <Shield size={20} className="text-emerald-500"/> Setores / Departamentos
                    </h3>
                    <div className="flex gap-2 mb-6">
                        <Input 
                            placeholder="Nome (ex: Jurídico)" 
                            value={newDeptName} 
                            onChange={e => setNewDeptName(e.target.value)} 
                        />
                        <Button onClick={handleCreateDept} variant="secondary" size="icon">
                            <PlusCircle size={20}/>
                        </Button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <div className="flex flex-wrap gap-2 content-start">
                            {depts.map(d => (
                                <Badge key={d.id} variant="default" className="bg-slate-800 text-slate-300 border-slate-700 py-1.5 px-3">
                                    {d.name}
                                </Badge>
                            ))}
                            {depts.length === 0 && <p className="text-slate-600 text-sm italic">Nenhum setor criado.</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Lista de Usuários */}
            <h3 className="font-bold text-slate-200 text-lg mb-4">Membros da Equipe</h3>
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
                <table className="w-full text-sm text-left text-slate-400">
                    <thead className="bg-slate-950/50 text-slate-500 font-bold uppercase text-xs">
                        <tr>
                            <th className="p-5">Nome</th>
                            <th className="p-5">Email</th>
                            <th className="p-5">Setor</th>
                            <th className="p-5">Permissão</th>
                            <th className="p-5 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {users.map(u => (
                            <tr key={u.id} className="hover:bg-slate-800/30 transition-colors">
                                <td className="p-5 font-bold text-slate-200">{u.name}</td>
                                <td className="p-5">{u.email}</td>
                                <td className="p-5">
                                    {u.department 
                                        ? <Badge variant="violet" className="bg-violet-500/10 text-violet-300 border-violet-500/20">{u.department.name}</Badge> 
                                        : <span className="text-slate-600">-</span>
                                    }
                                </td>
                                <td className="p-5">
                                    <Badge variant={u.role === 'ADMIN' ? 'danger' : 'info'} className={u.role === 'ADMIN' ? 'bg-rose-500/10 text-rose-300 border-rose-500/20' : 'bg-blue-500/10 text-blue-300 border-blue-500/20'}>
                                        {u.role}
                                    </Badge>
                                </td>
                                <td className="p-5 text-right">
                                    <button className="text-slate-600 hover:text-rose-500 transition"><Trash2 size={16}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

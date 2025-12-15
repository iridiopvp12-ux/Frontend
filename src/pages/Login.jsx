import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bot } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-950 font-sans relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-800 relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold mx-auto mb-4 shadow-lg shadow-violet-900/30">
            <Bot size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white">OmniDesk Pro</h1>
          <p className="text-slate-400 text-sm mt-1">Acesse seu painel de atendimento</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input 
            label="Email"
            type="email" 
            placeholder="nome@empresa.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Senha"
            type="password" 
            placeholder="Sua senha segura" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button className="w-full py-3">
            Entrar no Sistema
          </Button>
        </form>
        
        <p className="text-center text-slate-600 text-xs mt-6">
          &copy; 2024 OmniDesk Enterprise. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;

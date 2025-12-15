import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Login from './pages/Login';
import ChatWindow from './pages/ChatWindow';
import KanbanBoard from './pages/KanbanBoard';
import UserManagement from './pages/UserManagement';
import { Sidebar } from './components/layout/Sidebar';

// Inner component to use Auth Context
const MainLayout = () => {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('chat');
  const [selectedChatId, setSelectedChatId] = useState(null);

  if (!currentUser) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatWindow />;
      case 'tickets':
        return <KanbanBoard setActiveTab={setActiveTab} setSelectedChatId={setSelectedChatId} />;
      case 'users':
        return <UserManagement />;
      default:
        return <div className="flex-1 flex items-center justify-center text-slate-500">Em construção...</div>;
    }
  };

  return (
    <div className="flex h-screen w-full font-sans bg-slate-950 overflow-hidden text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={logout} />
      <div className="flex-1 h-full relative flex flex-col min-w-0">
        {renderContent()}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </AuthProvider>
  );
}

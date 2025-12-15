import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [departments, setDepartments] = useState([]);
  
  const API_URL = 'http://localhost:3001/api';

  const fetchContacts = useCallback(async () => {
    if (!currentUser) return;
    try {
      const res = await fetch(`${API_URL}/contacts`);
      const data = await res.json();
      if (!Array.isArray(data)) return;
      
      const formattedContacts = data.map(c => ({
        id: c.id,
        name: c.name || c.pushName || c.id.split('@')[0], 
        avatar: (c.name || c.pushName || c.id)[0].toUpperCase(),
        lastMsg: c.messages && c.messages[0] ? c.messages[0].content : 'Nova conversa',
        time: c.messages && c.messages[0] && c.messages[0].createdAt ? new Date(c.messages[0].createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '',
        isAiActive: c.isAiActive,
        lastTicketReport: c.tickets && c.tickets.length > 0 ? c.tickets[0].summary : null,
        unreadCount: 0 // Placeholder
      }));
      setContacts(formattedContacts);
    } catch (error) { console.error("Erro API Contatos", error); }
  }, [currentUser]);

  const fetchTickets = useCallback(async () => {
    if (!currentUser) return;
    try {
        const res = await fetch(`${API_URL}/tickets`);
        const data = await res.json();
        if (Array.isArray(data)) {
            setTickets(data.map(t => ({...t, contactName: t.contact?.name || t.contactId})));
        }
    } catch (error) { console.error("Erro API Tickets", error); }
  }, [currentUser]);

  const fetchDepartments = useCallback(async () => {
    if (!currentUser) return;
    try {
        const res = await fetch(`${API_URL}/departments`);
        const data = await res.json();
        if (Array.isArray(data)) setDepartments(data);
    } catch (error) { console.error("Erro API Departments", error); }
  }, [currentUser]);

  // Initial fetch
  useEffect(() => {
    if (currentUser) {
      fetchContacts();
      fetchTickets();
      fetchDepartments();
    }
  }, [currentUser, fetchContacts, fetchTickets, fetchDepartments]);

  // Polling setup could be added here or in components

  return (
    <AppContext.Provider value={{ 
      contacts, setContacts, fetchContacts,
      tickets, setTickets, fetchTickets,
      departments, fetchDepartments,
      API_URL
    }}>
      {children}
    </AppContext.Provider>
  );
};

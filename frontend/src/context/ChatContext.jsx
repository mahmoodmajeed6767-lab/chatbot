import { createContext, useContext, useState, useEffect, useCallback } from "react";
import * as api from "../api/chats";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchChats = useCallback(async () => {
    try {
      const data = await api.listChats();
      setChats(data);
    } catch (err) {
      console.error("Failed to load chats", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchChats();
  }, [fetchChats]);

  const createChat = useCallback(async (title = "New Chat") => {
    const chat = await api.createChat(title);
    setChats((prev) => [chat, ...prev]);
    return chat;
  }, []);

  const deleteChat = useCallback(async (id) => {
    await api.deleteChat(id);
    setChats((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateChatTitle = useCallback((chatId, title) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, title } : c))
    );
  }, []);

  return (
    <ChatContext.Provider value={{ chats, loading, createChat, deleteChat, updateChatTitle, refresh: fetchChats }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChatContext must be used within ChatProvider");
  return ctx;
}

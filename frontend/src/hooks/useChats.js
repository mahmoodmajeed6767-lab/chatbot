import { useState, useEffect, useCallback } from "react";
import * as api from "../api/chats";

export default function useChats(activeChatId) {
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [loadingChats, setLoadingChats] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .listChats()
      .then(setChats)
      .catch(setError)
      .finally(() => setLoadingChats(false));
  }, []);

  useEffect(() => {
    if (!activeChatId) {
      setMessages([]);
      return;
    }
    api.getChat(activeChatId).then((data) => {
      setMessages(data.messages);
      setChats((prev) =>
        prev.map((c) =>
          c.id === data.chat.id ? { ...c, ...data.chat } : c
        )
      );
    });
  }, [activeChatId]);

  const sendMessage = useCallback(
    async (content) => {
      if (!activeChatId || !content.trim()) return;
      setSending(true);
      const tempId = Date.now();
      setMessages((prev) => [
        ...prev,
        { id: tempId, role: "user", content, chat_id: activeChatId },
      ]);
      try {
        const assistantMsg = await api.sendMessage(activeChatId, content);
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        setError(err);
      } finally {
        setSending(false);
      }
    },
    [activeChatId]
  );

  const createChat = useCallback(async (title = "New Chat") => {
    const chat = await api.createChat(title);
    setChats((prev) => [chat, ...prev]);
    return chat;
  }, []);

  const deleteChat = useCallback(
    async (id) => {
      await api.deleteChat(id);
      setChats((prev) => prev.filter((c) => c.id !== id));
      if (activeChatId === id) setMessages([]);
    },
    [activeChatId]
  );

  const updateChatTitle = useCallback((chatId, title) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, title } : c))
    );
  }, []);

  return {
    chats,
    messages,
    sending,
    loadingChats,
    error,
    sendMessage,
    createChat,
    deleteChat,
    updateChatTitle,
  };
}

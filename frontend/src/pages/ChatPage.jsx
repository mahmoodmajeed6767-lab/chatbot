import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useChatContext } from "../context/ChatContext";
import useChats from "../hooks/useChats";
import ChatWindow from "../components/chat/ChatWindow";
import Spinner from "../components/ui/Spinner";

export default function ChatPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const numericChatId = chatId ? Number(chatId) : null;
  const { chats, loading: chatsLoading, createChat, updateChatTitle } = useChatContext();

  const {
    messages,
    sending,
    sendMessage,
  } = useChats(numericChatId);

  // Create first chat if none exist
  useEffect(() => {
    if (!chatsLoading && chats.length === 0 && !chatId) {
      createChat("New Chat").then((chat) => {
        navigate(`/chat/${chat.id}`, { replace: true });
      });
    }
  }, [chatsLoading, chats.length, chatId]);

  // Select first chat if none selected
  useEffect(() => {
    if (!chatsLoading && !chatId && chats.length > 0) {
      navigate(`/chat/${chats[0].id}`, { replace: true });
    }
  }, [chatsLoading, chatId, chats]);

  // Auto-title from first user message
  useEffect(() => {
    if (numericChatId && messages.length > 0) {
      const firstUserMsg = messages.find((m) => m.role === "user");
      const chat = chats.find((c) => c.id === numericChatId);
      if (firstUserMsg && chat?.title === "New Chat") {
        const title =
          firstUserMsg.content.length > 40
            ? firstUserMsg.content.slice(0, 40) + "..."
            : firstUserMsg.content;
        updateChatTitle(numericChatId, title);
      }
    }
  }, [messages, numericChatId, chats, updateChatTitle]);

  if (chatsLoading) return <Spinner size="lg" />;

  if (!numericChatId) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Select a chat or create a new one</p>
      </div>
    );
  }

  return (
    <ChatWindow
      messages={messages}
      onSend={sendMessage}
      sending={sending}
    />
  );
}

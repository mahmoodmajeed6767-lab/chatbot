import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import ChatList from "../chat/ChatList";
import Button from "../ui/Button";

export default function Sidebar({ chats, activeChatId, onCreateChat, onDeleteChat, loading, onClose }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={async () => {
            const chat = await onCreateChat();
            navigate(`/chat/${chat.id}`);
          }}
          className="w-full"
        >
          + New Chat
        </Button>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto p-2">
        {loading ? (
          <div className="text-sm text-gray-400 text-center py-4">Loading...</div>
        ) : (
          <ChatList
            chats={chats}
            activeChatId={activeChatId}
            onDelete={onDeleteChat}
            onClick={() => onClose?.()}
          />
        )}
      </div>

      {/* User menu */}
      <div className="border-t border-gray-200 p-3 flex flex-col gap-1">
        {isAdmin && (
          <Link
            to="/admin"
            onClick={() => onClose?.()}
            className="text-sm text-blue-600 hover:underline px-2 py-1"
          >
            Admin Dashboard
          </Link>
        )}
        <div className="flex items-center justify-between px-2">
          <span className="text-sm text-gray-600 truncate">{user?.username}</span>
          <button
            onClick={handleLogout}
            className="text-xs text-gray-400 hover:text-gray-700"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}

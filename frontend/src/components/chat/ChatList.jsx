import { Link } from "react-router-dom";

export default function ChatList({ chats, activeChatId, onDelete, onClick }) {
  if (chats.length === 0) {
    return (
      <div className="text-sm text-gray-400 text-center py-8">
        No chats yet. Start a new one!
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-1">
      {chats.map((chat) => (
        <li key={chat.id}>
          <Link
            to={`/chat/${chat.id}`}
            onClick={onClick}
            className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
              activeChatId === chat.id
                ? "bg-blue-100 text-blue-800"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span className="truncate flex-1">{chat.title}</span>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete(chat.id);
              }}
              className="ml-2 p-1 text-gray-400 hover:text-red-600 rounded"
              title="Delete chat"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </Link>
        </li>
      ))}
    </ul>
  );
}

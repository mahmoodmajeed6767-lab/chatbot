import { useState } from "react";
import { Outlet, useParams } from "react-router-dom";
import { useChatContext } from "../../context/ChatContext";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  const { chatId } = useParams();
  const { chats, loading, createChat, deleteChat } = useChatContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-white">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-30 w-72 bg-gray-50 border-r border-gray-200 transform transition-transform lg:relative lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          chats={chats}
          activeChatId={chatId ? Number(chatId) : null}
          onCreateChat={createChat}
          onDeleteChat={deleteChat}
          loading={loading}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      <main className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden flex items-center px-4 py-3 border-b border-gray-200 bg-white">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1 text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="ml-3 font-semibold text-gray-800">ChatBoard</h1>
        </div>

        <Outlet />
      </main>
    </div>
  );
}

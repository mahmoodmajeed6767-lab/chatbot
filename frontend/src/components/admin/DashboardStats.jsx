export default function DashboardStats({ stats }) {
  const cards = [
    { label: "Total Users", value: stats.total_users, color: "bg-blue-500" },
    { label: "Active Users", value: stats.active_users, color: "bg-green-500" },
    { label: "Total Chats", value: stats.total_chats, color: "bg-purple-500" },
    { label: "Total Messages", value: stats.total_messages, color: "bg-orange-500" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${card.color}`} />
            <span className="text-sm text-gray-500">{card.label}</span>
          </div>
          <p className="text-3xl font-bold mt-2">{card.value}</p>
        </div>
      ))}
    </div>
  );
}

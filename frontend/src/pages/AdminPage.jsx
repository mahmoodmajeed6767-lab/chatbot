import { useAuth } from "../context/AuthContext";
import useAdmin from "../hooks/useAdmin";
import DashboardStats from "../components/admin/DashboardStats";
import UserTable from "../components/admin/UserTable";
import Spinner from "../components/ui/Spinner";

export default function AdminPage() {
  const { logout } = useAuth();
  const { stats, users, loading, error, deleteUser, deactivateUser } = useAdmin();

  if (loading) return <Spinner size="lg" />;
  if (error)
    return (
      <div className="p-8 text-red-600">
        Failed to load admin data.{" "}
        <button onClick={() => window.location.reload()} className="underline">
          Retry
        </button>
      </div>
    );

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <span className="text-sm text-gray-500">Logged in as admin</span>
        </div>

        {stats && <DashboardStats stats={stats} />}

        <h2 className="text-lg font-semibold text-gray-800 mb-4">Users</h2>
        <UserTable
          users={users}
          onDelete={deleteUser}
          onDeactivate={deactivateUser}
        />
      </div>
    </div>
  );
}

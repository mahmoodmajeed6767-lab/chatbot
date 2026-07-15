import { useState, useEffect, useCallback } from "react";
import * as api from "../api/admin";

export default function useAdmin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsData, usersData] = await Promise.all([
        api.getDashboard(),
        api.listUsers(),
      ]);
      setStats(statsData);
      setUsers(usersData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const deleteUser = useCallback(
    async (id) => {
      await api.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    },
    []
  );

  const deactivateUser = useCallback(async (id) => {
    const updated = await api.deactivateUser(id);
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updated } : u))
    );
  }, []);

  return { stats, users, loading, error, deleteUser, deactivateUser, refresh: fetchData };
}

// ─── useUsers Hook ────────────────────────────────────────────────────────────
// Encapsulates all state management and API interactions for users.

import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/mockApi';

export const useUsers = () => {
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getUsers();
      setUsers(data);
    } catch (e) {
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const createUser = async (data) => {
    const newUser = await api.createUser(data);
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  const updateUser = async (id, data) => {
    const updated = await api.updateUser(id, data);
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  };

  const deleteUser = async (id) => {
    await api.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return { users, loading, error, createUser, updateUser, deleteUser, refetch: fetchUsers };
};

// src/App.jsx
import React, { useState, useMemo } from "react";
import { useUsers }      from "./hooks/useUsers";
import UserTable         from "./components/UserTable";
import UserModal         from "./components/UserModal";
import ConfirmDialog     from "./components/ConfirmDialog";
import SearchFilter      from "./components/SearchFilter";
import "./App.css";

export default function App() {
  const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();

  // Modal state
  const [modalOpen, setModalOpen]   = useState(false);
  const [editUser, setEditUser]     = useState(null);

  // Delete confirm state
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Filters
  const [filters, setFilters] = useState({ search: "", role: "", status: "" });

  // Derived: filtered users
  const filteredUsers = useMemo(() => {
    const q = filters.search.toLowerCase();
    return users.filter((u) => {
      const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRole   = !filters.role   || u.role   === filters.role;
      const matchStatus = !filters.status || u.status === filters.status;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, filters]);

  // Stats
  const stats = useMemo(() => ({
    total:    users.length,
    active:   users.filter((u) => u.status === "Active").length,
    admins:   users.filter((u) => u.role === "Admin").length,
    pending:  users.filter((u) => u.status === "Pending").length,
  }), [users]);

  // Handlers
  const openCreate = () => { setEditUser(null); setModalOpen(true); };
  const openEdit   = (u)  => { setEditUser(u);  setModalOpen(true); };
  const openDelete = (u)  => setDeleteTarget(u);

  const handleSubmit = (formData) =>
    editUser ? updateUser(editUser.id, formData) : createUser(formData);

  const handleDelete = async () => {
    await deleteUser(deleteTarget.id);
    setDeleteTarget(null);
  };

  const handleFilterChange = (changed) =>
    setFilters((prev) => ({ ...prev, ...changed }));

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="logo">UM</div>
          <div>
            <h1 className="app-title">User Management</h1>
            <p className="app-sub">Manage your team members and permissions</p>
          </div>
        </div>
        <button className="btn-primary" onClick={openCreate}>+ Add User</button>
      </header>

      {/* Stats */}
      <div className="stats-row">
        {[
          { label: "Total Users",   value: stats.total,   color: "#6c8fff" },
          { label: "Active",        value: stats.active,  color: "#47c98a" },
          { label: "Admins",        value: stats.admins,  color: "#ff8c47" },
          { label: "Pending",       value: stats.pending, color: "#f5c842" },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <span className="stat-value" style={{ color: s.color }}>{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Main content */}
      <main className="main-content">
        <SearchFilter
          search={filters.search}
          role={filters.role}
          status={filters.status}
          onChange={handleFilterChange}
          totalCount={users.length}
          filteredCount={filteredUsers.length}
        />

        {loading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading users…</p>
          </div>
        )}

        {error && <div className="error-banner">⚠️ {error}</div>}

        {!loading && !error && (
          <UserTable users={filteredUsers} onEdit={openEdit} onDelete={openDelete} />
        )}
      </main>

      {/* Modals */}
      <UserModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        editUser={editUser}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        userName={deleteTarget?.name}
      />
    </div>
  );
}

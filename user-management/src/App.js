// ─── App.js — Root Component ──────────────────────────────────────────────────

import React, { useState, useCallback } from 'react';
import './styles/global.css';

import { useUsers } from './hooks/useUsers';
import { useFilters } from './hooks/useFilters';

import Toolbar from './components/Toolbar';
import UserTable from './components/UserTable';
import UserModal from './components/UserModal';
import DeleteConfirm from './components/DeleteConfirm';
import { Toast } from './components/Toast';

const App = () => {
  const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
  const {
    search, setSearch,
    roleFilter, setRoleFilter,
    statusFilter, setStatusFilter,
    filtered, resetFilters,
  } = useFilters(users);

  // Modal state
  const [modal, setModal] = useState(null); // null | { type: 'create' | 'edit', user? }
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleCreate = () => setModal({ type: 'create', user: null });
  const handleEdit = (user) => setModal({ type: 'edit', user });
  const handleDelete = (user) => setDeleteTarget(user);

  const handleSave = async (formData) => {
    setIsSaving(true);
    try {
      if (modal.type === 'edit') {
        await updateUser(modal.user.id, formData);
        showToast(`${formData.name} updated successfully`);
      } else {
        await createUser(formData);
        showToast(`${formData.name} created successfully`);
      }
      setModal(null);
    } catch {
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteUser(deleteTarget.id);
      showToast(`${deleteTarget.name} deleted`);
      setDeleteTarget(null);
    } catch {
      showToast('Failed to delete user.', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  // ── Stats ──────────────────────────────────────────────────────────────────
  const counts = {
    total: users.length,
    active: users.filter(u => u.status === 'Active').length,
    admins: users.filter(u => u.role === 'Admin').length,
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="app" style={{ color: "white" }}>
      {/* Header */}
      <div className="header">
        <div>
          <h1 className="header-title">User <span>Management</span></h1>
          <p className="header-sub">// admin dashboard · {counts.total} users total</p>
        </div>
        <div className="stats">
          <div className="stat"><span className="stat-num">{counts.total}</span><span className="stat-lbl">Total</span></div>
          <div className="stat"><span className="stat-num">{counts.active}</span><span className="stat-lbl">Active</span></div>
          <div className="stat"><span className="stat-num">{counts.admins}</span><span className="stat-lbl">Admins</span></div>
        </div>
      </div>

      {/* Toolbar */}
      <Toolbar
        search={search} setSearch={setSearch}
        roleFilter={roleFilter} setRoleFilter={setRoleFilter}
        statusFilter={statusFilter} setStatusFilter={setStatusFilter}
        onReset={resetFilters}
        onCreate={handleCreate}
      />

      {/* Table / Loading / Error */}
      {loading ? (
        <div className="loading">
          <div className="load-ring" />
          <span>Loading users…</span>
        </div>
      ) : error ? (
        <div className="error-box">⚠ {error}</div>
      ) : (
        <UserTable users={filtered} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {/* Footer */}
      {!loading && !error && (
        <div className="footer">
          <span>Showing {filtered.length} of {users.length} users</span>
          <span>Data stored in localStorage (mock API)</span>
        </div>
      )}

      {/* Modals */}
      {modal && (
        <UserModal
          user={modal.user}
          onSave={handleSave}
          onClose={() => setModal(null)}
          isSaving={isSaving}
        />
      )}

      {deleteTarget && (
        <DeleteConfirm
          user={deleteTarget}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
          isDeleting={isDeleting}
        />
      )}

      {/* Toast */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default App;

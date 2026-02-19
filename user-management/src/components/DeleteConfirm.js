// ─── DeleteConfirm Component ─────────────────────────────────────────────────

import React from 'react';

const DeleteConfirm = ({ user, onConfirm, onCancel, isDeleting }) => (
  <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onCancel()}>
    <div className="modal modal-sm">
      <div className="delete-icon">⚠</div>
      <h2>Delete User</h2>
      <p>Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone.</p>
      <div className="modal-actions">
        <button className="btn btn-ghost" onClick={onCancel} disabled={isDeleting}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={isDeleting}>
          {isDeleting ? <span className="spinner" /> : 'Delete'}
        </button>
      </div>
    </div>
  </div>
);

export default DeleteConfirm;

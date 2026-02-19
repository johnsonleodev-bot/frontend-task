// src/components/ConfirmDialog.jsx
import React from "react";

export default function ConfirmDialog({ isOpen, onConfirm, onCancel, userName }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal confirm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">🗑️</div>
        <h2>Delete User</h2>
        <p>Are you sure you want to delete <strong>{userName}</strong>? This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

// src/components/UserTable.jsx
import React from "react";

const STATUS_CLASS = { Active: "badge-active", Inactive: "badge-inactive", Pending: "badge-pending" };
const ROLE_CLASS   = { Admin: "role-admin", Editor: "role-editor", Viewer: "role-viewer" };

function Avatar({ name }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  return <span className="avatar">{initials}</span>;
}

export default function UserTable({ users, onEdit, onDelete }) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👤</div>
        <p>No users found. Try adjusting your filters or add a new user.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="user-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={user.id} style={{ animationDelay: `${i * 40}ms` }} className="table-row">
              <td>
                <div className="user-cell">
                  <Avatar name={user.name} />
                  <span className="user-name">{user.name}</span>
                </div>
              </td>
              <td className="email-cell">{user.email}</td>
              <td><span className={`role-badge ${ROLE_CLASS[user.role] || ""}`}>{user.role}</span></td>
              <td><span className={`status-badge ${STATUS_CLASS[user.status] || ""}`}>{user.status}</span></td>
              <td>
                <div className="action-btns">
                  <button className="btn-edit" onClick={() => onEdit(user)} title="Edit user">✏️ Edit</button>
                  <button className="btn-del"  onClick={() => onDelete(user)} title="Delete user">🗑️</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

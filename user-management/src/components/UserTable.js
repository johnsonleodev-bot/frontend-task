// ─── UserTable Component ──────────────────────────────────────────────────────

import React from 'react';

const statusClass = { Active: 'badge-active', Inactive: 'badge-inactive', Pending: 'badge-pending' };
const roleIcons = { Admin: '⬡', Editor: '◈', Viewer: '◇' };

const Avatar = ({ name }) => {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const hue = [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  return (
    <div className="avatar" style={{ background: `hsl(${hue},60%,40%)` }}>
      {initials}
    </div>
  );
};

const UserTable = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◎</div>
        <p>No users match your filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="user-table" style={{ backgroundColor: "white", color: "black" }}>
        <thead >
          <tr>
            <th style={{ color: "white" }}>User</th>
            <th style={{ color: "white" }}>Email</th>
            <th style={{ color: "white" }}>Role</th>
            <th style={{ color: "white" }}>Status</th>
            <th style={{ color: "white" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={user.id} style={{ animationDelay: `${i * 40}ms` }}>
              <td>
                <div className="user-cell">
                  <Avatar name={user.name} />
                  <span className="user-name">{user.name}</span>
                </div>
              </td>
              <td><span className="email-text">{user.email}</span></td>
              <td>
                <span className="role-badge" style={{ color: "black" }}>
                  <span className="role-icon">{roleIcons[user.role]}</span>
                  {user.role}
                </span>
              </td>
              <td>
                <span className={`badge ${statusClass[user.status] || ''}`}>{user.status}</span>
              </td>
              <td>
                <div className="action-btns">
                  <button className="btn btn-sm btn-outline" style={{ color: "black" }} onClick={() => onEdit(user)}>Edit</button>
                  <button className="btn btn-sm btn-danger-outline" onClick={() => onDelete(user)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

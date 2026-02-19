// src/data/mockUsers.js
// Mock database - simulates a REST API

let users = [
  { id: 1, name: "Alice Johnson",   email: "alice@example.com",   role: "Admin",   status: "Active" },
  { id: 2, name: "Bob Smith",       email: "bob@example.com",     role: "Editor",  status: "Active" },
  { id: 3, name: "Carol White",     email: "carol@example.com",   role: "Viewer",  status: "Inactive" },
  { id: 4, name: "David Lee",       email: "david@example.com",   role: "Editor",  status: "Active" },
  { id: 5, name: "Eva Martinez",    email: "eva@example.com",     role: "Admin",   status: "Pending" },
  { id: 6, name: "Frank Brown",     email: "frank@example.com",   role: "Viewer",  status: "Active" },
  { id: 7, name: "Grace Kim",       email: "grace@example.com",   role: "Editor",  status: "Inactive" },
  { id: 8, name: "Henry Davis",     email: "henry@example.com",   role: "Viewer",  status: "Active" },
];

let nextId = 9;

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const api = {
  getUsers: async () => {
    await delay(400);
    return [...users];
  },

  createUser: async (userData) => {
    await delay(300);
    const newUser = { id: nextId++, ...userData };
    users.push(newUser);
    return newUser;
  },

  updateUser: async (id, userData) => {
    await delay(300);
    users = users.map((u) => (u.id === id ? { ...u, ...userData } : u));
    return users.find((u) => u.id === id);
  },

  deleteUser: async (id) => {
    await delay(300);
    users = users.filter((u) => u.id !== id);
    return { success: true };
  },
};

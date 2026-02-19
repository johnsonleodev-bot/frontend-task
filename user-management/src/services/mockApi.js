// Mock API Service — simulates REST with localStorage persistence

const STORAGE_KEY = 'um_users';
const DELAY = 400;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const defaultUsers = [
  { id: 1, name: 'Alice Chen',    email: 'alice@example.com',  role: 'Admin',  status: 'Active'   },
  { id: 2, name: 'Bob Martinez',  email: 'bob@example.com',    role: 'Editor', status: 'Active'   },
  { id: 3, name: 'Carol White',   email: 'carol@example.com',  role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'David Park',    email: 'david@example.com',  role: 'Editor', status: 'Active'   },
  { id: 5, name: 'Eva Rossi',     email: 'eva@example.com',    role: 'Viewer', status: 'Pending'  },
  { id: 6, name: 'Frank Okonkwo', email: 'frank@example.com',  role: 'Admin',  status: 'Active'   },
  { id: 7, name: 'Grace Kim',     email: 'grace@example.com',  role: 'Editor', status: 'Inactive' },
  { id: 8, name: 'Henry Liu',     email: 'henry@example.com',  role: 'Viewer', status: 'Active'   },
];

const load = () => {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : [...defaultUsers]; }
  catch { return [...defaultUsers]; }
};
const persist = (u) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(u)); } catch {} };

export const api = {
  getUsers:   async ()       => { await sleep(DELAY); return load(); },
  createUser: async (data)   => { await sleep(DELAY); const users = load(); const u = { ...data, id: Date.now() }; persist([...users, u]); return u; },
  updateUser: async (id, d)  => { await sleep(DELAY); const users = load().map(u => u.id === id ? { ...u, ...d } : u); persist(users); return users.find(u => u.id === id); },
  deleteUser: async (id)     => { await sleep(DELAY); persist(load().filter(u => u.id !== id)); return id; },
};

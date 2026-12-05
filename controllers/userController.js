// In-memory store (replace with a real DB later)
let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob',   email: 'bob@example.com'   },
];
let nextId = 3;

// GET /users
const getAllUsers = (req, res) => {
  res.json({ success: true, count: users.length, data: users });
};

// GET /users/:id
const getUserById = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, data: user });
};

// POST /users
const createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'name and email are required' });
  }
  const newUser = { id: nextId++, name, email };
  users.push(newUser);
  res.status(201).json({ success: true, data: newUser });
};

// PUT /users/:id
const updateUser = (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
  users[idx] = { ...users[idx], ...req.body };
  res.json({ success: true, data: users[idx] });
};

// DELETE /users/:id
const deleteUser = (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
  const removed = users.splice(idx, 1);
  res.json({ success: true, data: removed[0], message: 'User deleted' });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };

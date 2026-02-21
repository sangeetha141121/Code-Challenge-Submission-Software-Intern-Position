const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

router.post('/login', async (req, res) => {
  const { userId, password, role } = req.body;
  if (!userId || !password) return res.status(400).json({ message: 'Missing credentials' });

  const user = await User.findOne({ userId });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = password === user.password;
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  // role check: allow login only if role matches stored role
  if (role && role !== user.role) return res.status(403).json({ message: 'Invalid role' });

  const token = jwt.sign({ userId: user.userId, role: user.role, id: user._id }, JWT_SECRET, { expiresIn: '8h' });

  res.json({ id: user._id, userId: user.userId, name: user.name, role: user.role, token });
});

module.exports = router;

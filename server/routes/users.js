const express = require('express');
const router = express.Router();
const User = require('../models/User');

// middleware to parse token if present
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

function optionalAuth(req, res, next) {
  const h = req.headers.authorization;
  if (h && h.startsWith('Bearer ')) {
    const token = h.slice(7);
    try {
      req.user = jwt.verify(token, JWT_SECRET);
    } catch (e) {
      // ignore
    }
  }
  next();
}

router.use(optionalAuth);

router.get('/', async (req, res) => {
  const delay = parseInt(req.query.delay || '0', 10) || 0;
  if (delay) await new Promise((r) => setTimeout(r, delay));

  if (req.user?.role === 'admin') {
    const users = await User.find().select('-password');
    return res.json(users);
  }

  if (req.user) {
    const u = await User.findOne({ userId: req.user.userId }).select('-password');
    return res.json(u ? [u] : []);
  }

  // no auth: return public minimal list
  const users = await User.find().select('userId name role');
  res.json(users);
});

router.get('/:id', async (req, res) => {
  const u = await User.findById(req.params.id).select('-password');
  if (!u) return res.status(404).json({ message: 'Not found' });
  res.json(u);
});

router.post('/', async (req, res) => {
  const { userId, name, password, role } = req.body;
  if (!userId || !password) return res.status(400).json({ message: 'Missing fields' });
  const u = new User({ userId, name, password: password, role: role || 'user' });
  await u.save();
  res.status(201).json({ id: u._id, userId: u.userId, name: u.name, role: u.role });
});

router.put('/:id', async (req, res) => {
  const updates = { ...req.body };
  // NOTE: passwords are stored in plain text per request — no hashing applied
  const u = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
  if (!u) return res.status(404).json({ message: 'Not found' });
  res.json(u);
});

router.delete('/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

module.exports = router;

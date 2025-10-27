const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');


// Register
router.post('/register', async (req, res) => {
try {
const { name, email, password, role } = req.body;
let user = await User.findOne({ email });
if (user) return res.status(400).json({ msg: 'User already exists' });
user = new User({ name, email, password: await bcrypt.hash(password, 10), role });
await user.save();
const payload = { user: { id: user.id } };
jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
if (err) throw err;
res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
} catch (err) {
res.status(500).send('Server error');
}
});


// Login
router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
const payload = { user: { id: user.id } };
jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
if (err) throw err;
res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
} catch (err) {
res.status(500).send('Server error');
}
});


// Get current user
router.get('/me', auth, async (req, res) => {
const user = await User.findById(req.user.id).select('-password');
res.json(user);
});


module.exports = router;
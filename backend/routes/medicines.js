const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');
const auth = require('../middleware/auth');


// create medicine (admin)
router.post('/', auth, async (req, res) => {
if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
const { name, description, price, stock } = req.body;
const med = new Medicine({ name, description, price, stock });
await med.save();
res.json(med);
});


// delete medicine (admin)
router.delete('/:id', auth, async (req, res) => {
if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
await Medicine.findByIdAndDelete(req.params.id);
res.json({ msg: 'Deleted' });
});


// update stock/price (admin)
router.put('/:id', auth, async (req, res) => {
if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
const { price, stock, description, name } = req.body;
const med = await Medicine.findByIdAndUpdate(req.params.id, { price, stock, description, name }, { new: true });
res.json(med);
});


// list all medicines (public)
router.get('/', async (req, res) => {
const list = await Medicine.find().sort({ name: 1 });
res.json(list);
});


module.exports = router;
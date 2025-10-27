const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Medicine = require('../models/Medicine');


// place order
router.post('/', auth, async (req, res) => {
try {
const { items } = req.body; // [{ medicineId, quantity }]
let total = 0;
const orderItems = [];
for (const it of items) {
const med = await Medicine.findById(it.medicineId);
if (!med) return res.status(400).json({ msg: 'Medicine not found' });
if (med.stock < it.quantity) return res.status(400).json({ msg: `Insufficient stock for ${med.name}` });
med.stock -= it.quantity;
await med.save();
const linePrice = med.price * it.quantity;
total += linePrice;
orderItems.push({ medicine: med._id, quantity: it.quantity, price: med.price });
}
const order = new Order({ user: req.user.id, items: orderItems, total });
await order.save();
res.json(order);
} catch (err) {
console.error(err); res.status(500).send('Server error');
}
});


// get user orders
router.get('/', auth, async (req, res) => {
const orders = await Order.find({ user: req.user.id }).populate('items.medicine');
res.json(orders);
});


module.exports = router;
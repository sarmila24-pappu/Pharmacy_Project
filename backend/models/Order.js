const mongoose = require('mongoose');


const OrderSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
items: [
{
medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
quantity: Number,
price: Number
}
],
total: Number,
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Order', OrderSchema);
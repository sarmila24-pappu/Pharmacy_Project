const mongoose = require('mongoose');


const MedicineSchema = new mongoose.Schema({
name: { type: String, required: true },
description: String,
price: { type: Number, required: true },
stock: { type: Number, required: true, default: 0 }
}, { timestamps: true });


module.exports = mongoose.model('Medicine', MedicineSchema);
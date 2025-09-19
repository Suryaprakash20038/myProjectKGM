import mongoose from 'mongoose';


const cartItemSchema = new mongoose.Schema({
productId: { type: String, required: true },
title: String,
price: Number,
image: String,
quantity: { type: Number, default: 1 },
});


const cartSchema = new mongoose.Schema({
userId: { type: String, required: true, index: true },
  name: { type: String },   // 👈 add this
email: { type: String },
phone: { type: String }, 
items: [cartItemSchema],
}, { timestamps: true });


export default mongoose.model('Cart', cartSchema);
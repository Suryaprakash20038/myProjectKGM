import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: String,
  title: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  image: String,
});

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  name: { type: String, required: true },   // 👈 Added
  phone: { type: String, required: true },  // 👈 Added
  items: { type: [orderItemSchema], required: true },
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Paid','Processing','Shipped','Delivered'],
    default: 'Paid'
  },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);

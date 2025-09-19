import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  try {
    const { userId, name, phone, items, totalAmount } = req.body;

    if (!userId || !name || !phone || !items || items.length === 0) {
      return res.status(400).json({ message: 'Invalid data' });
    }

    const order = new Order({ userId, name, phone, items, totalAmount });
    await order.save();

    res.status(201).json(order);
  } catch (err) {
    console.error('createOrder error', err);
    res.status(500).json({ message: err.message });
  }
};


// Get orders for a specific user
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error('getUserOrders error', err);
    res.status(500).json({ message: err.message });
  }
};

// Get all orders (admin)
export const getAllOrders = async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error('getAllOrders error', err);
    res.status(500).json({ message: err.message });
  }
};

// Update order status (admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.status(200).json(order);
  } catch (err) {
    console.error('updateOrderStatus error', err);
    res.status(500).json({ message: err.message });
  }
};

// Delete order (admin)
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findByIdAndDelete(id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.status(200).json({ message: 'Order deleted' });
  } catch (err) {
    console.error('deleteOrder error', err);
    res.status(500).json({ message: err.message });
  }
};

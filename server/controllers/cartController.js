import Cart from '../models/Cart.js';
export const addToCart = async (req, res) => {
  try {
    const { userId, name, email, phone, item } = req.body;
    if (!userId || !item || !item.productId) {
      return res.status(400).json({ message: 'Missing data' });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({
        userId,
        name,
        email,
        phone,   // 👈 store phone too
        items: [{
          productId: item.productId,
          title: item.title,
          price: item.price,
          image: item.image || 'default.png',
          quantity: item.quantity || 1,
        }]
      });
    } else {
      cart.name = name || cart.name;
      cart.email = email || cart.email;
      cart.phone = phone || cart.phone;

      const existing = cart.items.find(i => i.productId === item.productId);
      if (existing) {
        existing.quantity += item.quantity || 1;
      } else {
        cart.items.push({
          productId: item.productId,
          title: item.title,
          price: item.price,
          image: item.image || 'default.png',
          quantity: item.quantity || 1,
        });
      }
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error('addToCart error', err);
    res.status(500).json({ message: err.message });
  }
};




// Get cart for a user
export const getCart = async (req, res) => {
try {
const { userId } = req.params;
const cart = await Cart.findOne({ userId });
res.status(200).json(cart || { userId, items: [] });
} catch (err) {
console.error('getCart error', err);
res.status(500).json({ message: err.message });
}
};
// Get all carts (admin)
export const getAllCarts = async (_req, res) => {
try {
const carts = await Cart.find().sort({ updatedAt: -1 });
res.status(200).json(carts);
} catch (err) {
console.error('getAllCarts error', err);
res.status(500).json({ message: err.message });
}
};


// Remove product from user's cart (user action)
export const removeFromCart = async (req, res) => {
try {
const { userId, productId } = req.body;
if (!userId || !productId) return res.status(400).json({ message: 'Missing data' });


let cart = await Cart.findOne({ userId });
if (!cart) return res.status(404).json({ message: 'Cart not found' });


cart.items = cart.items.filter(i => i.productId !== productId);
await cart.save();
res.status(200).json(cart);
} catch (err) {
console.error('removeFromCart error', err);
res.status(500).json({ message: err.message });
}
};


// Delete entire cart (admin)
export const deleteCart = async (req, res) => {
try {
const { id } = req.params;
const cart = await Cart.findByIdAndDelete(id);
if (!cart) return res.status(404).json({ message: 'Cart not found' });
res.status(200).json({ message: 'Cart deleted' });
} catch (err) {
console.error('deleteCart error', err);
res.status(500).json({ message: err.message });
}
};


// Delete single item from cart (admin)
export const deleteCartItem = async (req, res) => {
try {
const { cartId, itemId } = req.params;
const cart = await Cart.findById(cartId);
if (!cart) return res.status(404).json({ message: 'Cart not found' });


cart.items = cart.items.filter(it => it._id.toString() !== itemId);
await cart.save();
res.status(200).json(cart);
} catch (err) {
console.error('deleteCartItem error', err);
res.status(500).json({ message: err.message });
}
};
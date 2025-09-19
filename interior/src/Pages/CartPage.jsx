import React from 'react';
import { useCart } from '../Context/CartContext';
import { useNavigate } from 'react-router-dom';
import '../css/CartPage.css';

export default function CartPage() {
const { cartItems, loading, removeFromCart } = useCart();
const navigate = useNavigate();


if (loading) return <div className="p-4">Loading cart...</div>;


const total = cartItems.reduce((s, i) => s + (i.price || 0) * (i.quantity || 1), 0);
return (
<div className="cart-container">
  <h2 className="cart-title">🛒 Your Cart</h2>
  {cartItems.length === 0 ? (
    <p className="cart-empty">No items in cart.</p>
  ) : (
    <div className="mt-4 space-y-4">
      {cartItems.map((item) => (
  <div key={item.productId || item._id} className="cart-card mb-3">
    <img
      src={`http://localhost:5000/uploads/${item.image}`}
      alt={item.title}
      onError={(e) =>
        (e.target.src = "https://via.placeholder.com/90?text=No+Image")
      }
    />
    <div className="cart-details">
      <div className="title">{item.title}</div>
      <div className="qty">Qty: {item.quantity}</div>
    </div>
    <div className="cart-price">
      ₹{(item.price * item.quantity).toFixed(2)}
    </div>
    <div className="cart-actions">
      <button onClick={() => removeFromCart(item.productId)}>Remove</button>

      <button
        className="btn btn-primary"
        onClick={() => navigate("/payment", { state: { cartItems } })}
      >
        Pay
      </button>
    </div>
  </div>
))}

      <div className="cart-summary">
        <div>
          <div className="subtotal">Subtotal</div>
          <div className="total">₹{total.toFixed(2)}</div>
        </div>
        <div>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/payment", { state: { cartItems } })}
          >
            Checkout All
          </button>
        </div>
      </div>
    </div>
  )}
</div>

);
}
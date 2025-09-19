import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../css/PaymentPage.css";
import api from '../api/axiosConfig';

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems } = location.state || {};

  if (!cartItems || cartItems.length === 0) {
    return <p>No items selected for payment.</p>;
  }

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = async () => {
    try {
      const savedUser = JSON.parse(localStorage.getItem('cartUser'));
      if (!savedUser) {
        alert("Please fill your details first!");
        return;
      }

      const orderData = {
        userId: savedUser.userId || savedUser.email, // fallback if userId not set
        email: savedUser.email,
        name: savedUser.name,
        phone: savedUser.phone,
        items: cartItems,
        totalAmount: totalAmount,
      };

      const res = await api.post('/orders', orderData);
      console.log('Order successful', res.data);
      alert("Payment successful!");
      navigate('/home'); // redirect to home or orders page
    } catch (error) {
      console.error('Payment error:', error);
      alert("Payment failed. Check console for details.");
    }
  };

  return (
    <div className="container py-5 payment-container">
      <h2>💳 Payment</h2>

      {/* Items List */}
      <ul className="list-group mb-3">
        {cartItems.map((item, idx) => (
          <li
            key={idx}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {item.title} - ₹{item.price} × {item.quantity}
            <strong>₹{item.price * item.quantity}</strong>
          </li>
        ))}
      </ul>

      {/* Total */}
      <h3 className="mb-4">Total: ₹{totalAmount}</h3>

      {/* Payment Form */}
      <div className="payment-card">
        <form>
          <div className="mb-3">
            <label>Card Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="XXXX-XXXX-XXXX-XXXX"
            />
          </div>
          <div className="mb-3">
            <label>Expiry Date</label>
            <input type="text" className="form-control" placeholder="MM/YY" />
          </div>
          <div className="mb-3">
            <label>CVV</label>
            <input type="password" className="form-control" placeholder="***" />
          </div>
          <button
            type="button"
            className="btn btn-success w-100"
            onClick={handlePayment} // ✅ async function
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/all')
      .then(res => setOrders(res.data))
      .catch(err => console.error('fetch orders error', err.message));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await api.put(`/orders/${orderId}`, { status: newStatus });
      setOrders(orders.map(o => o._id === orderId ? res.data : o));
    } catch (err) {
      console.error('update status error', err.message);
    }
  };

  const handleDelete = async (orderId) => {
    try {
      await api.delete(`/orders/${orderId}`);
      setOrders(orders.filter(o => o._id !== orderId));
    } catch (err) {
      console.error('delete order error', err.message);
    }
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📦 All Orders (Admin)</h2>
      {orders.length === 0 && <p>No orders found.</p>}

      {orders.map(order => {
        const total = order.items.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0);

        return (
          <div key={order._id} className="border rounded-lg shadow-md mb-6 bg-white">
            {/* Header */}
            <div className="p-4 flex justify-between items-center bg-gray-100 rounded-t-lg">
              <div>
                <div className="font-semibold text-lg">
                  👤 {order.name || "Unknown"} 
                </div>
                <div className="text-sm text-gray-600">
                  📧 {order.email || "No email"} <br />
                  📞 {order.phone || "No phone"}
                </div>
              </div>
              <button 
                className="btn btn-danger"
                onClick={() => handleDelete(order._id)}
              >
                Delete Order
              </button>
            </div>

            {/* Items */}
            <div className="p-4">
              <ul>
                {order.items.map(item => (
                  <li key={item._id} className="flex justify-between items-center border-b py-2">
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-gray-500">
                        Qty: {item.quantity} × ₹{item.price}
                      </div>
                    </div>
                    <div className="font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className="mt-4 flex items-center justify-between">
                <div className="font-bold text-lg">
                  Total: ₹{total.toFixed(2)}
                </div>
                <div className="flex items-center gap-2">
                  <label>Status:</label>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="form-select border rounded p-1"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

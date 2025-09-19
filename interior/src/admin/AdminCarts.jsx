import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminCartPage() {
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/cart/all")
      .then((res) => {
        console.log("Fetched carts:", res.data);
        setCarts(Array.isArray(res.data) ? res.data : res.data.carts || []);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleDeleteCart = async (cartId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${cartId}`);
      setCarts(carts.filter((cart) => cart._id !== cartId));
    } catch (err) {
      console.error("Error deleting cart:", err);
    }
  };

  const handleDeleteCartItem = async (cartId, itemId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/cart/item/${cartId}/${itemId}`
      );
      setCarts(
        carts.map((cart) =>
          cart._id === cartId
            ? { ...cart, items: cart.items.filter((i) => i._id !== itemId) }
            : cart
        )
      );
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <div className="container py-5">
      <h2>All Carts (Admin)</h2>
      {carts.length === 0 && <p>No carts found.</p>}

      {carts.map((cart) => (
        <div key={cart._id} className="mb-4">
         <h5>
  User: {cart.name || "N/A"} ({cart.email || "No email"}) - {cart.phone || "No phone"}
</h5>

          <button
            className="btn btn-danger btn-sm mb-2"
            onClick={() => handleDeleteCart(cart._id)}
          >
            Delete Cart
          </button>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.length === 0 ? (
                <tr>
                  <td colSpan="5">No items in this cart.</td>
                </tr>
              ) : (
                cart.items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <img
                        src={`http://localhost:5000/uploads/${item.image}`}
                        alt={item.title}
                        style={{ width: "60px", height: "60px", objectFit: "cover" }}
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/60?text=No+Image";
                        }}
                      />
                    </td>
                    <td>{item.title}</td>
                    <td>₹{item.price}</td>
                    <td>{item.quantity}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDeleteCartItem(cart._id, item._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

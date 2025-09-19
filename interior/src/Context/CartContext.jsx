import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { toast } from "react-toastify";
const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Get user from localStorage
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("cartUser");
    return saved ? JSON.parse(saved) : null;
  });

  // ✅ Form popup control
  const [showForm, setShowForm] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);

  // Load cart on mount
  useEffect(() => {
    if (!user?.userId) {
      setLoading(false);
      return;
    }

    async function load() {
      try {
        const res = await API.get(`/cart/user/${user.userId}`);
        setCartItems(res.data.items || []);
      } catch (err) {
        console.error("Cart fetch error:", err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  // ✅ Add item to cart
const addToCart = async (item) => {
  try {
    const savedUser = JSON.parse(localStorage.getItem("cartUser"));
    if (!savedUser) {
      toast.error("Please fill your details first!");
      return;
    }

    const res = await API.post("/cart", {
      userId: savedUser.email,
      name: savedUser.name,
      email: savedUser.email,
      phone: savedUser.phone,
      item,
    });

    setCartItems(res.data.items || []);
    toast.success(`${item.title} added to cart 🛒`);
  } catch (error) {
    console.error("addToCart error:", error.message);
    toast.error("Failed to add to cart ❌");
  }
};

  // Remove item from cart
 const removeFromCart = async (productId) => {
  try {
    const savedUser = JSON.parse(localStorage.getItem("cartUser"));
    if (!savedUser?.email) {
      toast.error("User not found!");
      return;
    }

    const res = await API.post("/cart/remove", {
      userId: savedUser.email,   // ✅ ok
      productId,                 // ❌ here is the problem
    });

    setCartItems(res.data.items || []);
  } catch (err) {
    console.error("removeFromCart error:", err.message);
  }
};


  return (
    <CartContext.Provider value={{ cartItems, loading, addToCart, removeFromCart }}>
      {children}

      {/* ✅ Popup Form */}
      {showForm && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
        >
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h3 className="text-xl mb-4">Enter Your Details</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = e.target.name.value;
                const email = e.target.email.value;
                const phone = e.target.phone.value;
                saveUserDetails({ name, email, phone });
              }}
            >
              <div className="mb-3">
                <label className="block mb-1">Name</label>
                <input name="name" className="form-control w-full border px-2 py-1" required />
              </div>
              <div className="mb-3">
                <label className="block mb-1">Email</label>
                <input type="email" name="email" className="form-control w-full border px-2 py-1" required />
              </div>
              <div className="mb-3">
                <label className="block mb-1">Phone</label>
                <input type="tel" name="phone" className="form-control w-full border px-2 py-1" required />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

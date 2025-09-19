import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { toast } from "react-toastify";

export default function Hall() {
  const { addToCart } = useCart();
  const [galleryImages, setGalleryImages] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [pendingItem, setPendingItem] = useState(null);

  // 🔹 Fetch designs from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/designs/Hall")
      .then((res) => setGalleryImages(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Handle Add to Cart
  const handleAddToCart = (item) => {
    const savedUser = localStorage.getItem("cartUser");
    if (!savedUser) {
      setPendingItem(item);
      setShowForm(true);
    } else {
      addToCart({
        productId: item._id,
        title: item.title,
        price: item.price,
        image: item.image,
        quantity: 1,
      });
      toast.success(`${item.title} added to cart 🛒`);
    }
  };

  // Handle form submit
  const submitCart = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("⚠️ Please fill all fields");
      return;
    }

    localStorage.setItem("cartUser", JSON.stringify(formData));

    if (pendingItem) {
      addToCart({
        productId: pendingItem._id,
        title: pendingItem.title,
        price: pendingItem.price,
        image: pendingItem.image,
        quantity: 1,
      });
      toast.success(`${pendingItem.title} added to cart 🛒`);
      setPendingItem(null);
    }

    setShowForm(false);
  };

  return (
    <div>
      {/* Banner Section */}
      <section className="banner-area relative">
        <div className="overlay overlay-bg"></div>
        <div className="container text-center">
          <h1 className="text-white">Hall</h1>
          <p className="text-white">
            <Link to="/">Home</Link> / Hall
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <div className="container py-5">
        <div className="row">
          {galleryImages.map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card">
                <img
                  src={`http://localhost:5000/uploads/${item.image}`}
                  alt={item.title}
                  className="card-img-top"
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedItem(item)}
                />
                <div className="card-body">
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                  <p>₹{item.price}</p>

                  <button
                    className="btn btn-success w-100"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Form for User Details */}
      {showForm && pendingItem && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Enter your details to add "{pendingItem.title}"</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowForm(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={submitCart}>
                  <div className="mb-3">
                    <label>Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="mb-3">
                    <label>Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-success w-100"
                  >
                    Submit & Add to Cart
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Preview for Item */}
      {selectedItem && !showForm && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{selectedItem.title}</h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedItem(null)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <img
                  src={`http://localhost:5000/uploads/${selectedItem.image}`}
                  alt={selectedItem.title}
                  className="img-fluid mb-3"
                />
                <p>{selectedItem.description}</p>
                <p>Price: ₹{selectedItem.price}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

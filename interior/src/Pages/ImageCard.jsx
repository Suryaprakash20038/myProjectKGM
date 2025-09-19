// src/components/ImageCard.jsx
import React, { useState } from "react";
import { useCart } from "./context/CartContext";

export default function ImageCard({ src, name, price }) {
  const { addToCart } = useCart();
  const [showDetails, setShowDetails] = useState(false);

  const handleDoubleClick = () => {
    setShowDetails(true);
  };

  return (
    <div className="card shadow-sm">
      <img
        src={src}
        alt={name}
        className="card-img-top"
        style={{ height: "250px", objectFit: "cover", borderRadius: "8px" }}
        onDoubleClick={handleDoubleClick}
      />

      {showDetails && (
        <div className="p-3 text-center">
          <h5>{name}</h5>
          <p>₹{price}</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              addToCart({ src, name, price });
              setShowDetails(false);
            }}
          >
            Add to Cart
          </button>
        </div>
      )}
    </div>
  );
}

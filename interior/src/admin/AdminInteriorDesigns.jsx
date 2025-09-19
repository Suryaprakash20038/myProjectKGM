import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminInteriorDesigns.css";

function AdminInteriorDesigns() {
  const [designs, setDesigns] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDesigns();
  }, []);

  const fetchDesigns = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/designs");
      setDesigns(res.data);
    } catch (err) {
      console.error("Error fetching designs:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/designs/${editingId}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/designs", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setForm({
        title: "",
        description: "",
        category: "",
        price: "",
        image: null,
      });
      fetchDesigns();
    } catch (err) {
      console.error("Error saving design:", err);
    }
  };

  const handleEdit = (design) => {
    setForm({
      title: design.title,
      description: design.description,
      category: design.category,
      price: design.price || "",
      image: null,
    });
    setEditingId(design._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this design?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/designs/${id}`);
      fetchDesigns();
    } catch (err) {
      console.error("Error deleting design:", err);
    }
  };

  return (
    <div className="admin-designs-container">
      {/* Form */}
      <div className="admin-designs-form">
        <h2>{editingId ? "Edit Interior Design" : "Add New Interior Design"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="admin-designs-input">
            <label>Design Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-designs-input">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="admin-designs-input">
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Bedroom">Bedroom</option>
              <option value="Hall">Hall</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Open Space">Open Space</option>
              <option value="Modern Office">Modern Office</option>
            </select>
          </div>

          <div className="admin-designs-input">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-designs-input">
            <label>Image</label>
            <input type="file" onChange={handleFileChange} />
          </div>

          <div className="admin-designs-actions">
            <button type="submit" className="btn-save">
              {editingId ? "Update Design" : "Create Design"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  setForm({
                    title: "",
                    description: "",
                    category: "",
                    price: "",
                    image: null,
                  });
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="admin-designs-table">
        <h2>Manage Interior Designs</h2>
        <table>
          <thead>
            <tr>
              <th>Sl. No</th>
              <th>Image</th>
              <th>Title</th>
              <th>Description</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {designs.map((design, index) => (
              <tr key={design._id}>
                <td>{index + 1}</td>
                <td>
                  {design.image ? (
                    <img
                      src={`http://localhost:5000/uploads/${design.image}`}
                      alt={design.title}
                      width="80"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>{design.title}</td>
                <td>{design.description}</td>
                <td>{design.category}</td>
                <td>₹{design.price || "N/A"}</td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(design)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(design._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminInteriorDesigns;

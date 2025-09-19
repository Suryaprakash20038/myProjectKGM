import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../css/Register.css"; // ✅ custom CSS

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/register", form);

      localStorage.setItem("token", res.data.token || "");
      localStorage.setItem("role", res.data.user?.role || "user");

      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-page">
      <div className="register-box">
        <h2 className="register-title">Create an Account</h2>

        {error && <p className="register-error">{error}</p>}

        <form onSubmit={handleSubmit} className="register-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="register-input"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="register-input"
            required
          />

          {/* Password with show/hide toggle */}
          <div className="register-password-wrapper">
            <input
              type={showPass ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="register-input"
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="register-toggle"
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="register-input"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <p className="register-login-text">
          Already have an account?{" "}
          <Link to="/login" className="register-login-link">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

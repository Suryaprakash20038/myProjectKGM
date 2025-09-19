import React, { useState } from "react";
import axios from "axios";
import "../css/Contacts.css";

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", formData);
      alert("✅ Message Sent!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      alert("❌ Failed to send message");
    }
  };

  return (
    <>
      {/* 🔹 Banner Section */}
      <section className="banner-area relative">
        <div className="overlay overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="about-content col-lg-12 text-center">
              <h1 className="text-white">Contact Us</h1>
              <p className="text-white link-nav">
                <a href="/">Home</a>{" "}
                <span className="lnr lnr-arrow-right"></span>{" "}
                <a href="/contact">Contact Us</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Contact Page Section */}
      <section className="contact-page-area section-gap">
        <div className="container">
          <div className="row">
            {/* Contact Form */}
            <div className="col-lg-8">
              <form
                className="form-area contact-form text-right"
                onSubmit={handleSubmit}
              >
                <div className="row">
                  <div className="col-lg-6 form-group">
                    <input
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="common-input mb-20 form-control"
                      required
                      type="text"
                    />
                    <input
                      name="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={handleChange}
                      className="common-input mb-20 form-control"
                      required
                      type="email"
                    />
                    <input
                      name="subject"
                      placeholder="Enter your subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="common-input mb-20 form-control"
                      required
                      type="text"
                    />
                  </div>
                  <div className="col-lg-6 form-group">
                    <textarea
                      className="common-textarea form-control"
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <div className="col-lg-12 text-right">
                    <button className="genric-btn primary circle" type="submit">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

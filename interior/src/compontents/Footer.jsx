import React from "react";
import "../css/Footer.css";
import 'font-awesome/css/font-awesome.min.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">
          {/* About Us */}
          <div className="col-md-3 mb-4">
            <h5>About Us</h5>
            <p>
              If you own an iPhone, you’ve probably already worked out how much
              fun it is to use it to watch movies—it has that.
            </p>
            <p className="footer-text">
              &copy;{new Date().getFullYear()} All rights reserved | This
              template is made with <span className="heart">♡</span> by{" "}
              <a href="https://colorlib.com" target="_blank" rel="noreferrer">
                Colorlib
              </a>{" "}
              and distributed by{" "}
              <a
                href="https://themewagon.com"
                target="_blank"
                rel="noreferrer"
              >
                ThemeWagon
              </a>
            </p>
          </div>

          {/* Newsletter */}
          <div className="col-md-3 mb-4">
            <h5>Newsletter</h5>
            <p>Stay update with our latest</p>
            <form className="newsletter-form d-flex">
              <input
                type="email"
                placeholder="Email Address"
                className="form-control me-2"
              />
              <button type="submit" className="btn-send">
                →
              </button>
            </form>
          </div>

          {/* Follow Us */}
          <div className="col-md-3 mb-4">
            <h5>Follow Us</h5>
            <p>Let us be social</p>
            <div className="social-icons">
              <a href="#"><i className="fa fa-facebook"></i></a>
              <a href="#"><i className="fa fa-twitter"></i></a>
              <a href="#"><i className="fa fa-dribbble"></i></a>
              <a href="#"><i className="fa fa-behance"></i></a>
            </div>
          </div>

          {/* Map */}
          <div className="col-md-3 mb-4">
            <h5>Location</h5>
            <div className="map-wrap" style={{ width: "100%", height: "120px" }}>
              <iframe
                title="Google Map"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23609.738112389416!2d77.05641133645634!3d11.154169529559393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8fa2826f0481d%3A0x8cffb3cb8c0549d2!2sKunnathur%2C%20Tamil%20Nadu%20641107!5e0!3m2!1sen!2sin!4v1754543637602!5m2!1sen!2sin"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

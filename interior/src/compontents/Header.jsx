import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/Header.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import {
  FaFacebookF,
  FaTwitter,
  FaDribbble,
  FaBehance,
  FaBars,
  FaTimes,
} from 'react-icons/fa';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header id="header" className="header-bg">
      {/* Top Bar */}
      <div className="header-top py-2 bg-dark text-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-sm-6 col-4 header-top-left">
              <a href="tel:+9530123654896" className="text-light me-3">
                +953 012 3654 896
              </a>
              <a href="mailto:support@colorlib.com" className="text-light">
                support@colorlib.com
              </a>
            </div>
            <div className="col-lg-6 col-sm-6 col-8 header-top-right text-end">
              <ul className="list-inline mb-0">
                <li className="list-inline-item">
                  <a href="#"><FaFacebookF className="text-light" /></a>
                </li>
                <li className="list-inline-item">
                  <a href="#"><FaTwitter className="text-light" /></a>
                </li>
                <li className="list-inline-item">
                  <a href="#"><FaDribbble className="text-light" /></a>
                </li>
                <li className="list-inline-item">
                  <a href="#"><FaBehance className="text-light" /></a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div className="main-menu bg-dark text-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center py-3">
            {/* Logo */}
            <div id="logo">
              <Link to="/"><img src="/img/logo.png" alt="Logo" style={{ height: '40px' }} /></Link>
            </div>

            {/* Hamburger for Mobile */}
            <div className="d-lg-none" onClick={toggleMenu}>
              {isMenuOpen ? (
                <FaTimes className="text-white fs-3" />
              ) : (
                <FaBars className="text-white fs-3" />
              )}
            </div>

            {/* Navigation */}
            <nav
              className={`d-lg-flex align-items-center ${isMenuOpen ? 'd-block' : 'd-none d-lg-block'}`}
            >
              <ul className="nav flex-column flex-lg-row mt-3 mt-lg-0">
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/services">Services</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/projects">Projects</Link>
                </li>

                {/* Ideas Dropdown */}
                <li className="nav-item dropdown">
                  <Link
                    className="nav-link dropdown-toggle text-light"
                    to="#"
                    id="ideasDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Ideas
                  </Link>
                  <ul className="dropdown-menu" aria-labelledby="ideasDropdown">
                    <li><Link className="dropdown-item" to="/ideas/kitchen">Kitchen</Link></li>
                    <li><Link className="dropdown-item" to="/ideas/bedroom">Bedroom</Link></li>
                    <li><Link className="dropdown-item" to="/ideas/hall">Hall</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><Link className="dropdown-item" to="/ideas/office/modern">Modern Office</Link></li>
                    <li><Link className="dropdown-item" to="/ideas/office/open-space">Open Space</Link></li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/cart">Cart</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/contact">Contact</Link>
                </li>
                <li className="nav-item">
  <Link className="nav-link text-warning fw-bold" to="/login">
    Login
  </Link>
</li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

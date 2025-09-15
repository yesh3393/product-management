import React from 'react';
import '../styles/main.css';

export function Navbar() {
  return (
    <nav className="navbar">
      <h2>Product Management</h2>
      <div className="nav-links">
        <a href="/">Dashboard</a>
        <a href="/products">Products</a>
      </div>
    </nav>
  );
}

import React from 'react';
import '../styles/main.css';

export function Card({ title, value }) {
  return (
    <div className="card">
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}

export function Loader() {
  return <div className="loader">Loading...</div>;
}

export function Error({ message }) {
  return <div className="error">{message}</div>;
}

export function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by title..."
      value={value}
      onChange={onChange}
    />
  );
}

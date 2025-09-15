import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Layout';  
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

function App() {
  return (
    <div className="main-layout">
      <div className="main-content">
        <Navbar />
        <div className="content-wrapper">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
            </Routes>
          </BrowserRouter>
        </div>
      </div>
    </div>
  );
}

export default App;

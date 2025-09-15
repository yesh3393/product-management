import React, { useState } from 'react';
import '../styles/producttable.css';

function ProductTable({ products }) {
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;
  const totalPages = Math.ceil(products.length / productsPerPage);

  const currentProducts = products.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  return (
    <div>
      <table className="product-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Price ($)</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {currentProducts.map(p => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.category}</td>
              <td>{p.price.toFixed(2)}</td>
              <td>{p.rating?.rate ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ProductTable;

import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../utils/api';
import ProductTable from '../components/ProductTable';
import { SearchBar, Loader, Error } from '../components/UIComponents';
import '../styles/pages.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;

  return (
    <div className="products-page">
      <SearchBar value={search} onChange={e => setSearch(e.target.value)} />
      <ProductTable products={filtered} />
    </div>
  );
}

export default Products;

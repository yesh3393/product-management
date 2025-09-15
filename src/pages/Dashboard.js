import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../utils/api';
import { getKPIs, computeCategoryStats } from '../utils/helpers';
import { Card, Loader, Error } from '../components/UIComponents';
import CombinedBarChart from '../components/CombinedBarChart';
import '../styles/pages.css';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('Failed to load data'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;

  const kpis = getKPIs(products);
  const chartData = computeCategoryStats(products);

  return (
    <div className="dashboard">
      {/* <h2>Home</h2> */}
      <div className="dashboard-main">
        <div className="kpi-cards-vertical">
          <Card title="Total Products" value={kpis.totalProducts} />
          <Card title="Total Categories" value={kpis.totalCategories} />
          <Card title="Average Price" value={`$${kpis.avgPrice}`} />
          <Card title="Average Rating" value={kpis.avgRating} />
        </div>
        <div className="dashboard-chart-wrap">
          <CombinedBarChart chartData={chartData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

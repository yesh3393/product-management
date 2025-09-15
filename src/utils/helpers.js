export function getKPIs(products) {
  const totalProducts = products.length;
  const categories = new Set(products.map(p => p.category));
  const totalCategories = categories.size;
  const avgPrice = (products.reduce((a, p) => a + p.price, 0) / totalProducts).toFixed(2);
  const avgRating = (products.reduce((a, p) => a + (p.rating?.rate || 0), 0) / totalProducts).toFixed(2);

  return { totalProducts, totalCategories, avgPrice, avgRating };
}

export function computeCategoryStats(products) {
  const categoryMap = {};
  products.forEach(p => {
    if (!categoryMap[p.category]) categoryMap[p.category] = [];
    categoryMap[p.category].push(p.price);
  });
  return Object.entries(categoryMap).map(([category, prices]) => ({
    category,
    count: prices.length,
    avgPrice: (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2),
  }));
}

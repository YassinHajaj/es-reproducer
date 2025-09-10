import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="loading">
        <p>Loading smartphones...</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="no-results">
        <h3>No smartphones found</h3>
        <p>Try adjusting your search criteria or filters</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
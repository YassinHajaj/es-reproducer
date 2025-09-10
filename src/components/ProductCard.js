import React from 'react';

const ProductCard = ({ product }) => {
  const {
    brand,
    model,
    price,
    specs,
    colors,
    rating
  } = product;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    
    if (hasHalfStar) {
      stars.push('☆');
    }

    return stars.join('');
  };

  return (
    <div className="product-card">
      <div className="product-header">
        <div className="product-brand">{brand}</div>
        <h3 className="product-model">{model}</h3>
        <div className="product-price">{formatPrice(price)}</div>
        {rating && (
          <div style={{ color: '#f39c12', fontSize: '14px', marginTop: '5px' }}>
            {renderStars(rating)} {rating.toFixed(1)}
          </div>
        )}
      </div>

      <div className="product-specs">
        {specs.ram && (
          <div className="spec-row">
            <span className="spec-label">RAM</span>
            <span className="spec-value">{specs.ram}</span>
          </div>
        )}
        {specs.storage && (
          <div className="spec-row">
            <span className="spec-label">Storage</span>
            <span className="spec-value">{specs.storage}</span>
          </div>
        )}
        {specs.screen_size && (
          <div className="spec-row">
            <span className="spec-label">Screen</span>
            <span className="spec-value">{specs.screen_size}"</span>
          </div>
        )}
        {specs.camera && (
          <div className="spec-row">
            <span className="spec-label">Camera</span>
            <span className="spec-value">{specs.camera}</span>
          </div>
        )}
        {specs.battery && (
          <div className="spec-row">
            <span className="spec-label">Battery</span>
            <span className="spec-value">{specs.battery}</span>
          </div>
        )}
        {specs.os && (
          <div className="spec-row">
            <span className="spec-label">OS</span>
            <span className="spec-value">{specs.os}</span>
          </div>
        )}
      </div>

      {colors && colors.length > 0 && (
        <div className="product-colors">
          <div className="spec-label">Colors:</div>
          <div className="colors-list">
            {colors.slice(0, 3).map((color, index) => (
              <span key={index} className="color-tag">
                {color}
              </span>
            ))}
            {colors.length > 3 && (
              <span className="color-tag">+{colors.length - 3} more</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
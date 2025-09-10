import React from 'react';

const Filters = ({ facets, selectedFilters, onFilterChange }) => {
  const handleCheckboxChange = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  const handlePriceRangeChange = (field, value) => {
    // Prevent negative values
    const numericValue = parseFloat(value);
    const validValue = isNaN(numericValue) || numericValue < 0 ? '' : value;
    
    onFilterChange('priceRange', {
      ...selectedFilters.priceRange,
      [field]: validValue
    });
  };

  if (!facets || Object.keys(facets).length === 0) {
    return (
      <div className="filters">
        <p>Loading filters...</p>
      </div>
    );
  }

  return (
    <div className="filters">
      <h2>Filters</h2>
      
      {/* Price Range */}
      <div className="filter-section">
        <h3>Price Range</h3>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            min="0"
            value={selectedFilters.priceRange.min}
            onChange={(e) => handlePriceRangeChange('min', e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            min="0"
            value={selectedFilters.priceRange.max}
            onChange={(e) => handlePriceRangeChange('max', e.target.value)}
          />
        </div>
        
        {facets.priceRanges && facets.priceRanges.length > 0 && (
          <div style={{ marginTop: '10px' }}>
            {facets.priceRanges.map((range, index) => (
              <div key={index} style={{ fontSize: '12px', color: '#666', padding: '2px 0' }}>
                {range.name}: {range.count} phones
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      {facets.brands && facets.brands.length > 0 && (
        <div className="filter-section">
          <h3>Brand</h3>
          {facets.brands.map((brand) => (
            <label key={brand.name} className="filter-option">
              <div>
                <input
                  type="checkbox"
                  checked={selectedFilters.brands.includes(brand.name)}
                  onChange={() => handleCheckboxChange('brands', brand.name)}
                />
                {brand.name}
              </div>
              <span className="filter-count">{brand.count}</span>
            </label>
          ))}
        </div>
      )}

      {/* RAM Filter */}
      {facets.ram && facets.ram.length > 0 && (
        <div className="filter-section">
          <h3>RAM</h3>
          {facets.ram.map((ram) => (
            <label key={ram.name} className="filter-option">
              <div>
                <input
                  type="checkbox"
                  checked={selectedFilters.ram.includes(ram.name)}
                  onChange={() => handleCheckboxChange('ram', ram.name)}
                />
                {ram.name}
              </div>
              <span className="filter-count">{ram.count}</span>
            </label>
          ))}
        </div>
      )}

      {/* Storage Filter */}
      {facets.storage && facets.storage.length > 0 && (
        <div className="filter-section">
          <h3>Storage</h3>
          {facets.storage.map((storage) => (
            <label key={storage.name} className="filter-option">
              <div>
                <input
                  type="checkbox"
                  checked={selectedFilters.storage.includes(storage.name)}
                  onChange={() => handleCheckboxChange('storage', storage.name)}
                />
                {storage.name}
              </div>
              <span className="filter-count">{storage.count}</span>
            </label>
          ))}
        </div>
      )}

      {/* Screen Size Filter */}
      {facets.screenSizes && facets.screenSizes.length > 0 && (
        <div className="filter-section">
          <h3>Screen Size</h3>
          {facets.screenSizes.map((size) => (
            <label key={size.value} className="filter-option">
              <div>
                <input
                  type="checkbox"
                  checked={selectedFilters.screenSize.includes(size.value)}
                  onChange={() => handleCheckboxChange('screenSize', size.value)}
                />
                {size.name}
              </div>
              <span className="filter-count">{size.count}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default Filters;
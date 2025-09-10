import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import ProductList from './components/ProductList';
import { searchSmartphones } from './services/elasticsearch';

function App() {
  const [products, setProducts] = useState([]);
  const [facets, setFacets] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    brands: [],
    priceRange: { min: '', max: '' },
    ram: [],
    storage: [],
    screenSize: []
  });
  const [totalResults, setTotalResults] = useState(0);

  const performSearch = useCallback(async () => {
    setLoading(true);
    try {
      const result = await searchSmartphones(searchQuery, selectedFilters);
      setProducts(result.products);
      setFacets(result.facets);
      setTotalResults(result.total);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedFilters]);

  useEffect(() => {
    performSearch();
  }, [performSearch]);

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => {
      const newFilters = { ...prev };
      
      if (filterType === 'priceRange') {
        newFilters.priceRange = value;
      } else {
        if (newFilters[filterType].includes(value)) {
          newFilters[filterType] = newFilters[filterType].filter(item => item !== value);
        } else {
          newFilters[filterType] = [...newFilters[filterType], value];
        }
      }
      
      return newFilters;
    });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Smartphone Search</h1>
        <p>Discover the perfect smartphone with advanced search and filtering</p>
      </div>
      
      <div className="search-container">
        <Filters 
          facets={facets}
          selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange}
        />
        
        <div className="main-content">
          <SearchBar 
            value={searchQuery}
            onChange={handleSearchChange}
          />
          
          <div className="results-info">
            {totalResults > 0 && (
              <p>Found {totalResults} smartphone{totalResults !== 1 ? 's' : ''}</p>
            )}
          </div>
          
          <ProductList 
            products={products}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
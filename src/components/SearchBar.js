import React, { useState, useEffect } from 'react';

const SearchBar = ({ value, onChange }) => {
  const [searchTerm, setSearchTerm] = useState(value);

  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, onChange]);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search smartphones by brand, model, or specifications..."
      value={searchTerm}
      onChange={handleInputChange}
    />
  );
};

export default SearchBar;
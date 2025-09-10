import axios from 'axios';

const ES_URL = process.env.REACT_APP_ELASTICSEARCH_URL || 'http://localhost:9200';
const INDEX_NAME = 'smartphones';

export const searchSmartphones = async (query = '', filters = {}) => {
  try {
    const searchBody = buildSearchQuery(query, filters);
    
    const response = await axios.post(`${ES_URL}/${INDEX_NAME}/_search`, searchBody, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return parseSearchResponse(response.data);
  } catch (error) {
    console.error('Elasticsearch search failed:', error);
    throw error;
  }
};

const buildSearchQuery = (query, filters) => {
  const { brands, priceRange, ram, storage, screenSize } = filters;
  
  const mustQueries = [];
  const shouldQueries = [];
  const postFilters = [];

  if (query && query.trim()) {
    shouldQueries.push(
      {
        multi_match: {
          query: query,
          fields: ["brand^2", "model^2", "specs.ram", "specs.storage", "colors"],
          type: "best_fields",
          fuzziness: "AUTO"
        }
      }
    );
  }

  // Add filters as post-filters instead of query filters
  if (brands && brands.length > 0) {
    postFilters.push({
      terms: { "brand.keyword": brands }
    });
  }

  if (priceRange.min || priceRange.max) {
    const priceFilter = { range: { price: {} } };
    if (priceRange.min) priceFilter.range.price.gte = parseInt(priceRange.min);
    if (priceRange.max) priceFilter.range.price.lte = parseInt(priceRange.max);
    postFilters.push(priceFilter);
  }

  if (ram && ram.length > 0) {
    postFilters.push({
      terms: { "specs.ram.keyword": ram }
    });
  }

  if (storage && storage.length > 0) {
    postFilters.push({
      terms: { "specs.storage.keyword": storage }
    });
  }

  if (screenSize && screenSize.length > 0) {
    postFilters.push({
      terms: { "specs.screen_size": screenSize }
    });
  }

  const searchQuery = {
    bool: {}
  };

  if (mustQueries.length > 0) {
    searchQuery.bool.must = mustQueries;
  }

  if (shouldQueries.length > 0) {
    searchQuery.bool.should = shouldQueries;
    searchQuery.bool.minimum_should_match = 1;
  }

  if (mustQueries.length === 0 && shouldQueries.length === 0) {
    searchQuery.match_all = {};
  }

  // Helper function to create filter excluding a specific filter type
  const createFilterExcluding = (excludeType) => {
    const filteredPostFilters = [];
    
    if (excludeType !== 'brands' && brands && brands.length > 0) {
      filteredPostFilters.push({ terms: { "brand.keyword": brands } });
    }
    if (excludeType !== 'priceRange' && (priceRange.min || priceRange.max)) {
      const priceFilter = { range: { price: {} } };
      if (priceRange.min) priceFilter.range.price.gte = parseInt(priceRange.min);
      if (priceRange.max) priceFilter.range.price.lte = parseInt(priceRange.max);
      filteredPostFilters.push(priceFilter);
    }
    if (excludeType !== 'ram' && ram && ram.length > 0) {
      filteredPostFilters.push({ terms: { "specs.ram.keyword": ram } });
    }
    if (excludeType !== 'storage' && storage && storage.length > 0) {
      filteredPostFilters.push({ terms: { "specs.storage.keyword": storage } });
    }
    if (excludeType !== 'screenSize' && screenSize && screenSize.length > 0) {
      filteredPostFilters.push({ terms: { "specs.screen_size": screenSize } });
    }

    return filteredPostFilters.length > 0 ? { bool: { must: filteredPostFilters } } : undefined;
  };

  // Create aggregations with smart filtering
  const smartAggregations = {
    brands: {
      filter: createFilterExcluding('brands') || { match_all: {} },
      aggs: {
        brands: {
          terms: {
            field: "brand.keyword",
            size: 20
          }
        }
      }
    },
    ram_options: {
      filter: createFilterExcluding('ram') || { match_all: {} },
      aggs: {
        ram_options: {
          terms: {
            field: "specs.ram.keyword",
            size: 10
          }
        }
      }
    },
    storage_options: {
      filter: createFilterExcluding('storage') || { match_all: {} },
      aggs: {
        storage_options: {
          terms: {
            field: "specs.storage.keyword",
            size: 15
          }
        }
      }
    },
    screen_sizes: {
      filter: createFilterExcluding('screenSize') || { match_all: {} },
      aggs: {
        screen_sizes: {
          terms: {
            field: "specs.screen_size",
            size: 10
          }
        }
      }
    }
  };

  const searchBody = {
    size: 50,
    query: mustQueries.length === 0 && shouldQueries.length === 0 ? { match_all: {} } : searchQuery,
    aggs: {
      // Filtered aggregations for price ranges and stats
      price_ranges: {
        range: {
          field: "price",
          ranges: [
            { to: 200, key: "Under $200" },
            { from: 200, to: 400, key: "$200 - $400" },
            { from: 400, to: 600, key: "$400 - $600" },
            { from: 600, to: 800, key: "$600 - $800" },
            { from: 800, to: 1000, key: "$800 - $1000" },
            { from: 1000, key: "Over $1000" }
          ]
        }
      },
      price_stats: {
        stats: {
          field: "price"
        }
      },
      // Smart aggregations
      ...smartAggregations
    },
    sort: [
      { price: { order: "asc" } }
    ]
  };

  // Add post_filter if we have any filters
  if (postFilters.length > 0) {
    searchBody.post_filter = {
      bool: {
        must: postFilters
      }
    };
  }

  return searchBody;
};

const parseSearchResponse = (response) => {
  const products = response.hits.hits.map(hit => ({
    id: hit._id,
    ...hit._source
  }));

  const facets = {
    brands: response.aggregations.brands.brands.buckets.map(bucket => ({
      name: bucket.key,
      count: bucket.doc_count
    })),
    priceRanges: response.aggregations.price_ranges.buckets
      .filter(bucket => bucket.doc_count > 0)
      .map(bucket => ({
        name: bucket.key,
        count: bucket.doc_count,
        from: bucket.from,
        to: bucket.to
      })),
    ram: response.aggregations.ram_options.ram_options.buckets.map(bucket => ({
      name: bucket.key,
      count: bucket.doc_count
    })),
    storage: response.aggregations.storage_options.storage_options.buckets.map(bucket => ({
      name: bucket.key,
      count: bucket.doc_count
    })),
    screenSizes: response.aggregations.screen_sizes.screen_sizes.buckets.map(bucket => ({
      name: bucket.key + '"',
      value: bucket.key,
      count: bucket.doc_count
    })),
    priceStats: response.aggregations.price_stats
  };

  return {
    products,
    facets,
    total: response.hits.total.value
  };
};

export const initializeIndex = async () => {
  try {
    await axios.head(`${ES_URL}/${INDEX_NAME}`);
  } catch (error) {
    if (error.response?.status === 404) {
      await createIndex();
      await loadSampleData();
    }
  }
};

const createIndex = async () => {
  const mapping = {
    mappings: {
      properties: {
        brand: {
          type: "text",
          fields: {
            keyword: { type: "keyword" }
          }
        },
        model: {
          type: "text",
          fields: {
            keyword: { type: "keyword" }
          }
        },
        price: { type: "integer" },
        specs: {
          properties: {
            ram: {
              type: "text",
              fields: {
                keyword: { type: "keyword" }
              }
            },
            storage: {
              type: "text",
              fields: {
                keyword: { type: "keyword" }
              }
            },
            screen_size: { type: "float" },
            camera: { type: "text" },
            battery: { type: "text" },
            os: { type: "text" }
          }
        },
        colors: { type: "text" },
        release_date: { type: "date" },
        rating: { type: "float" }
      }
    }
  };

  await axios.put(`${ES_URL}/${INDEX_NAME}`, mapping, {
    headers: { 'Content-Type': 'application/json' }
  });
};

const loadSampleData = async () => {
  const smartphones = getSampleSmartphones();
  
  const bulkBody = smartphones.flatMap(phone => [
    { index: { _index: INDEX_NAME } },
    phone
  ]);

  await axios.post(`${ES_URL}/_bulk`, 
    bulkBody.map(line => JSON.stringify(line)).join('\n') + '\n',
    {
      headers: { 'Content-Type': 'application/x-ndjson' }
    }
  );
};

const getSampleSmartphones = () => [
  {
    brand: "Apple",
    model: "iPhone 15 Pro",
    price: 999,
    specs: {
      ram: "8GB",
      storage: "128GB",
      screen_size: 6.1,
      camera: "48MP Triple",
      battery: "3274mAh",
      os: "iOS 17"
    },
    colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
    release_date: "2023-09-15",
    rating: 4.6
  },
  {
    brand: "Apple",
    model: "iPhone 15",
    price: 799,
    specs: {
      ram: "6GB",
      storage: "128GB",
      screen_size: 6.1,
      camera: "48MP Dual",
      battery: "3349mAh",
      os: "iOS 17"
    },
    colors: ["Pink", "Yellow", "Green", "Blue", "Black"],
    release_date: "2023-09-15",
    rating: 4.5
  },
  {
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    price: 1199,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.8,
      camera: "200MP Quad",
      battery: "5000mAh",
      os: "Android 14"
    },
    colors: ["Titanium Gray", "Titanium Black", "Titanium Violet", "Titanium Yellow"],
    release_date: "2024-01-17",
    rating: 4.7
  },
  {
    brand: "Samsung",
    model: "Galaxy S24",
    price: 799,
    specs: {
      ram: "8GB",
      storage: "128GB",
      screen_size: 6.2,
      camera: "50MP Triple",
      battery: "4000mAh",
      os: "Android 14"
    },
    colors: ["Onyx Black", "Marble Gray", "Cobalt Violet", "Amber Yellow"],
    release_date: "2024-01-17",
    rating: 4.4
  },
  {
    brand: "Google",
    model: "Pixel 8 Pro",
    price: 999,
    specs: {
      ram: "12GB",
      storage: "128GB",
      screen_size: 6.7,
      camera: "50MP Triple",
      battery: "5050mAh",
      os: "Android 14"
    },
    colors: ["Obsidian", "Porcelain", "Bay"],
    release_date: "2023-10-04",
    rating: 4.5
  },
  {
    brand: "Google",
    model: "Pixel 8",
    price: 699,
    specs: {
      ram: "8GB",
      storage: "128GB",
      screen_size: 6.2,
      camera: "50MP Dual",
      battery: "4575mAh",
      os: "Android 14"
    },
    colors: ["Obsidian", "Hazel", "Rose"],
    release_date: "2023-10-04",
    rating: 4.3
  },
  {
    brand: "OnePlus",
    model: "12 Pro",
    price: 899,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.82,
      camera: "50MP Triple",
      battery: "5400mAh",
      os: "Android 14"
    },
    colors: ["Silky Black", "Flowy Emerald"],
    release_date: "2024-01-23",
    rating: 4.4
  },
  {
    brand: "OnePlus",
    model: "12",
    price: 799,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.82,
      camera: "50MP Triple",
      battery: "5400mAh",
      os: "Android 14"
    },
    colors: ["Silky Black", "Flowy Emerald"],
    release_date: "2024-01-23",
    rating: 4.3
  },
  {
    brand: "Xiaomi",
    model: "14 Ultra",
    price: 1199,
    specs: {
      ram: "16GB",
      storage: "512GB",
      screen_size: 6.73,
      camera: "50MP Quad",
      battery: "5300mAh",
      os: "Android 14"
    },
    colors: ["Black", "White"],
    release_date: "2024-02-25",
    rating: 4.6
  },
  {
    brand: "Xiaomi",
    model: "14",
    price: 699,
    specs: {
      ram: "8GB",
      storage: "256GB",
      screen_size: 6.36,
      camera: "50MP Triple",
      battery: "4610mAh",
      os: "Android 14"
    },
    colors: ["Black", "White", "Green", "Pink"],
    release_date: "2023-10-26",
    rating: 4.2
  },
  {
    brand: "Huawei",
    model: "P60 Pro",
    price: 999,
    specs: {
      ram: "8GB",
      storage: "256GB",
      screen_size: 6.67,
      camera: "48MP Triple",
      battery: "4815mAh",
      os: "HarmonyOS 3.1"
    },
    colors: ["Rococo Pearl", "Emerald Green", "Phantom Black"],
    release_date: "2023-03-23",
    rating: 4.3
  },
  {
    brand: "Nothing",
    model: "Phone 2",
    price: 599,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.7,
      camera: "50MP Dual",
      battery: "4700mAh",
      os: "Android 13"
    },
    colors: ["Dark Gray", "White"],
    release_date: "2023-07-11",
    rating: 4.1
  }
];

const elasticsearchService = { searchSmartphones, initializeIndex };
export default elasticsearchService;
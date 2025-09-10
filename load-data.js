const axios = require('axios');

const ES_URL = 'http://localhost:9200';
const INDEX_NAME = 'smartphones';

const smartphones = [
  {
    brand: "Apple",
    model: "iPhone 15 Pro Max",
    price: 1199,
    specs: {
      ram: "8GB",
      storage: "256GB",
      screen_size: 6.7,
      camera: "48MP Triple",
      battery: "4441mAh",
      os: "iOS 17"
    },
    colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
    release_date: "2023-09-15",
    rating: 4.7
  },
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
    brand: "Apple",
    model: "iPhone 14 Pro",
    price: 899,
    specs: {
      ram: "6GB",
      storage: "128GB",
      screen_size: 6.1,
      camera: "48MP Triple",
      battery: "3200mAh",
      os: "iOS 16"
    },
    colors: ["Deep Purple", "Gold", "Silver", "Space Black"],
    release_date: "2022-09-16",
    rating: 4.5
  },
  {
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    price: 1299,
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
    model: "Galaxy S24+",
    price: 999,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.7,
      camera: "50MP Triple",
      battery: "4900mAh",
      os: "Android 14"
    },
    colors: ["Onyx Black", "Marble Gray", "Cobalt Violet", "Amber Yellow"],
    release_date: "2024-01-17",
    rating: 4.6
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
    brand: "Samsung",
    model: "Galaxy S23 Ultra",
    price: 1099,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.8,
      camera: "200MP Quad",
      battery: "5000mAh",
      os: "Android 13"
    },
    colors: ["Phantom Black", "Cream", "Green", "Lavender"],
    release_date: "2023-02-17",
    rating: 4.6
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
    brand: "Google",
    model: "Pixel 7 Pro",
    price: 799,
    specs: {
      ram: "12GB",
      storage: "128GB",
      screen_size: 6.7,
      camera: "50MP Triple",
      battery: "5003mAh",
      os: "Android 13"
    },
    colors: ["Obsidian", "Snow", "Hazel"],
    release_date: "2022-10-13",
    rating: 4.4
  },
  {
    brand: "OnePlus",
    model: "12 Pro",
    price: 899,
    specs: {
      ram: "16GB",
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
    brand: "OnePlus",
    model: "11 Pro",
    price: 699,
    specs: {
      ram: "16GB",
      storage: "256GB",
      screen_size: 6.7,
      camera: "50MP Triple",
      battery: "5000mAh",
      os: "Android 13"
    },
    colors: ["Titan Black", "Eternal Green"],
    release_date: "2023-02-07",
    rating: 4.2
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
      ram: "12GB",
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
    brand: "Xiaomi",
    model: "13 Pro",
    price: 899,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.73,
      camera: "50MP Triple",
      battery: "4820mAh",
      os: "Android 13"
    },
    colors: ["Ceramic Black", "Ceramic White", "Flora Green"],
    release_date: "2022-12-11",
    rating: 4.3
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
  },
  {
    brand: "Nothing",
    model: "Phone 1",
    price: 399,
    specs: {
      ram: "8GB",
      storage: "128GB",
      screen_size: 6.55,
      camera: "50MP Dual",
      battery: "4500mAh",
      os: "Android 12"
    },
    colors: ["Black", "White"],
    release_date: "2022-07-21",
    rating: 3.9
  },
  {
    brand: "Oppo",
    model: "Find X6 Pro",
    price: 899,
    specs: {
      ram: "16GB",
      storage: "512GB",
      screen_size: 6.82,
      camera: "50MP Triple",
      battery: "5000mAh",
      os: "Android 13"
    },
    colors: ["Desert Silver", "Glacier Blue"],
    release_date: "2023-03-21",
    rating: 4.2
  },
  {
    brand: "Vivo",
    model: "X90 Pro+",
    price: 999,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.78,
      camera: "50MP Quad",
      battery: "4700mAh",
      os: "Android 13"
    },
    colors: ["Legendary Black", "Asteroid Blue"],
    release_date: "2022-11-22",
    rating: 4.3
  },
  {
    brand: "Realme",
    model: "GT 5 Pro",
    price: 599,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.78,
      camera: "50MP Triple",
      battery: "5400mAh",
      os: "Android 14"
    },
    colors: ["Burning Red", "Glacier White"],
    release_date: "2023-12-07",
    rating: 4.0
  },
  {
    brand: "Honor",
    model: "Magic 6 Pro",
    price: 899,
    specs: {
      ram: "12GB",
      storage: "512GB",
      screen_size: 6.8,
      camera: "50MP Triple",
      battery: "5600mAh",
      os: "Android 14"
    },
    colors: ["Black", "Green", "Purple"],
    release_date: "2024-01-11",
    rating: 4.1
  },
  {
    brand: "Asus",
    model: "ROG Phone 8 Pro",
    price: 1199,
    specs: {
      ram: "24GB",
      storage: "1TB",
      screen_size: 6.78,
      camera: "50MP Triple",
      battery: "6000mAh",
      os: "Android 14"
    },
    colors: ["Phantom Black", "Storm White"],
    release_date: "2024-01-09",
    rating: 4.5
  },
  {
    brand: "Sony",
    model: "Xperia 1 V",
    price: 1099,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.5,
      camera: "48MP Triple",
      battery: "5000mAh",
      os: "Android 13"
    },
    colors: ["Black", "Platinum Silver", "Khaki Green"],
    release_date: "2023-05-11",
    rating: 4.2
  },
  {
    brand: "Motorola",
    model: "Edge 50 Pro",
    price: 699,
    specs: {
      ram: "12GB",
      storage: "256GB",
      screen_size: 6.7,
      camera: "50MP Triple",
      battery: "4500mAh",
      os: "Android 14"
    },
    colors: ["Moonlight Pearl", "Black Beauty", "Pantone"],
    release_date: "2024-04-03",
    rating: 4.0
  },
  {
    brand: "Fairphone",
    model: "5",
    price: 499,
    specs: {
      ram: "8GB",
      storage: "256GB",
      screen_size: 6.46,
      camera: "50MP Triple",
      battery: "4200mAh",
      os: "Android 13"
    },
    colors: ["Sky Blue", "Transparent", "Matte Black"],
    release_date: "2023-08-30",
    rating: 4.1
  },
  {
    brand: "CMF",
    model: "Phone 1",
    price: 199,
    specs: {
      ram: "6GB",
      storage: "128GB",
      screen_size: 6.67,
      camera: "50MP Dual",
      battery: "5000mAh",
      os: "Android 14"
    },
    colors: ["Black", "Light Green", "Orange"],
    release_date: "2024-07-08",
    rating: 3.8
  }
];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const waitForElasticsearch = async () => {
  console.log('Waiting for Elasticsearch to be ready...');
  let attempts = 0;
  const maxAttempts = 30;
  
  while (attempts < maxAttempts) {
    try {
      const response = await axios.get(`${ES_URL}/_cluster/health`);
      if (response.data.status === 'green' || response.data.status === 'yellow') {
        console.log('Elasticsearch is ready!');
        return;
      }
    } catch (error) {
      console.log(`Attempt ${attempts + 1}: Elasticsearch not ready yet...`);
    }
    
    attempts++;
    await sleep(2000);
  }
  
  throw new Error('Elasticsearch did not become ready in time');
};

const createIndex = async () => {
  console.log('Creating smartphones index...');
  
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

  try {
    await axios.delete(`${ES_URL}/${INDEX_NAME}`);
    console.log('Deleted existing index');
  } catch (error) {
    console.log('No existing index to delete');
  }

  await axios.put(`${ES_URL}/${INDEX_NAME}`, mapping, {
    headers: { 'Content-Type': 'application/json' }
  });

  console.log('Index created successfully');
};

const loadData = async () => {
  console.log('Loading smartphone data...');
  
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

  await axios.post(`${ES_URL}/${INDEX_NAME}/_refresh`);
  
  console.log(`Successfully loaded ${smartphones.length} smartphones`);
};

const main = async () => {
  try {
    await waitForElasticsearch();
    await createIndex();
    await loadData();
    
    console.log('Data loading completed successfully!');
    console.log('You can now access the application at http://localhost:3000');
  } catch (error) {
    console.error('Error during data loading:', error);
    process.exit(1);
  }
};

main();
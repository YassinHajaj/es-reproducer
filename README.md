# Smartphone Search Application

A React-based smartphone search application powered by Elasticsearch with advanced faceted search capabilities.

## Features

- **Dynamic Faceted Search**: Uses Elasticsearch aggregations to show/hide filters based on available data
- **Real-time Search**: Search across brand, model, and specifications with fuzzy matching
- **Advanced Filtering**: Filter by brand, price range, RAM, storage, screen size
- **Responsive Design**: Mobile-first responsive design
- **Sample Data**: Pre-loaded with 30+ realistic smartphone entries

## Architecture

- **Frontend**: React 18 with functional components and hooks
- **Backend**: Elasticsearch 8.11.0 with custom search queries
- **Data**: Comprehensive smartphone dataset with specifications
- **Infrastructure**: Docker Compose for easy deployment

## Quick Start

1. **Prerequisites**:
   - Docker and Docker Compose installed
   - At least 4GB RAM available for Elasticsearch

2. **Start the application**:
   ```bash
   docker-compose up -d
   ```

3. **Wait for initialization** (30-60 seconds):
   - Elasticsearch will start and become ready
   - Sample smartphone data will be automatically loaded
   - Frontend will build and start

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Elasticsearch: http://localhost:9200

## Development

### Local Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start Elasticsearch only**:
   ```bash
   docker-compose up elasticsearch data-loader -d
   ```

3. **Start React development server**:
   ```bash
   npm start
   ```

### Elasticsearch Operations

**Check cluster health**:
```bash
curl http://localhost:9200/_cluster/health
```

**View smartphone index**:
```bash
curl http://localhost:9200/smartphones/_search?pretty
```

**Sample search query**:
```bash
curl -X POST "localhost:9200/smartphones/_search" -H 'Content-Type: application/json' -d'
{
  "query": {
    "multi_match": {
      "query": "iPhone",
      "fields": ["brand", "model"]
    }
  }
}'
```

## Technical Implementation

### Faceted Search Architecture

The application uses Elasticsearch aggregations to implement dynamic faceted search:

1. **Brand Facets**: Terms aggregation on `brand.keyword`
2. **Price Range Facets**: Range aggregation with predefined price buckets
3. **Specification Facets**: Terms aggregations on RAM, storage, and screen size
4. **Dynamic Visibility**: Facets appear/disappear based on search results

### Search Features

- **Multi-field Search**: Searches across brand, model, RAM, storage, and colors
- **Fuzzy Matching**: Handles typos and partial matches
- **Boolean Filtering**: Combines multiple filters with AND logic
- **Price Range Filtering**: Supports min/max price boundaries
- **Sorting**: Default sort by price (ascending)

### Sample Data Schema

```json
{
  "brand": "Apple",
  "model": "iPhone 15 Pro",
  "price": 999,
  "specs": {
    "ram": "8GB",
    "storage": "128GB",
    "screen_size": 6.1,
    "camera": "48MP Triple",
    "battery": "3274mAh",
    "os": "iOS 17"
  },
  "colors": ["Natural Titanium", "Blue Titanium"],
  "release_date": "2023-09-15",
  "rating": 4.6
}
```

## Troubleshooting

### Common Issues

1. **CORS Errors (most common)**:
   - Ensure Elasticsearch CORS is enabled in docker-compose.yml
   - Restart services: `docker-compose restart elasticsearch frontend`
   - Check browser console for specific error messages

2. **Elasticsearch not starting**:
   - Increase Docker memory allocation to at least 4GB
   - Check logs: `docker-compose logs elasticsearch`

3. **No search results**:
   - Wait for data loader to complete: `docker-compose logs data-loader`
   - Verify data: `curl http://localhost:9200/smartphones/_count`

4. **Frontend connection issues**:
   - Ensure Elasticsearch is healthy before starting frontend
   - Check network connectivity between containers
   - Verify CORS headers in browser network tab

### Reset Data

To completely reset the application:

```bash
docker-compose down -v
docker-compose up -d
```

## Customization

### Adding More Data

Edit `load-data.js` to add more smartphones or modify the existing data structure.

### Modifying Search Logic

Update the search queries in `src/services/elasticsearch.js`:
- Adjust field weights in multi_match queries
- Add new aggregations for additional facets
- Modify price range buckets

### UI Customization

Modify styling in `src/index.css` or create new component-specific CSS files.

## Performance Notes

- Elasticsearch is configured with 512MB heap size for development
- For production, increase heap size and add multiple nodes
- Consider implementing pagination for large datasets
- Add caching layer for frequent searches

## License

This project is for demonstration purposes.
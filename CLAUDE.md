# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Smartphone Search Application - A React frontend with Elasticsearch backend providing faceted search capabilities for smartphone listings.

## Common Development Commands

### Docker Operations
- Start application: `docker-compose up -d`
- View logs: `docker-compose logs [service-name]`
- Stop application: `docker-compose down`
- Reset with fresh data: `docker-compose down -v && docker-compose up -d`

### Local Development
- Install dependencies: `npm install`
- Start React dev server: `npm start` (requires Elasticsearch running)
- Run React tests: `npm test`
- Build production: `npm run build`

### Elasticsearch Operations
- Check cluster health: `curl http://localhost:9200/_cluster/health`
- View smartphone index: `curl http://localhost:9200/smartphones/_search?pretty`
- Check data count: `curl http://localhost:9200/smartphones/_count`

## Architecture Overview

### Frontend (React)
- **Entry point**: `src/index.js` → `src/App.js`
- **Components**: `src/components/` - SearchBar, Filters, ProductList, ProductCard
- **Services**: `src/services/elasticsearch.js` - All Elasticsearch integration
- **Styling**: `src/index.css` - Responsive CSS with mobile-first approach

### Backend (Elasticsearch)
- **Index**: `smartphones` with mapping for brand, model, price, specs
- **Data Loading**: `load-data.js` - Initializes index and loads 30+ sample smartphones
- **Search Features**: Multi-field search, faceted filtering, price ranges

### Key Integration Points
- **Search API**: React components call `searchSmartphones()` function
- **Faceted Search**: Uses Elasticsearch aggregations for dynamic filters
- **Docker Network**: Frontend connects to Elasticsearch via `smartphone-network`

## Development Patterns

### Adding New Search Features
1. Update search query in `src/services/elasticsearch.js`
2. Add new aggregations for facets
3. Update filter components in `src/components/Filters.js`
4. Test with sample queries

### Modifying UI Components
- All styling in `src/index.css` using CSS classes
- Components are functional with hooks
- State management in main `App.js` component

### Data Structure
Each smartphone document contains: brand, model, price, specs (ram, storage, screen_size, camera, battery, os), colors, release_date, rating

## Troubleshooting
- Elasticsearch needs 30-60 seconds to initialize
- Check `docker-compose logs data-loader` to verify sample data loading
- Frontend proxy configured for Elasticsearch at `http://localhost:9200`
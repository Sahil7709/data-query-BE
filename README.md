# 🚀 Generic Admin Dashboard API

A **production-ready**, **fully dynamic** Node.js + Express + MongoDB backend that works with **any MongoDB collection and any fields** without hardcoded schemas.

## ✨ Key Features

- ✅ **No Hardcoded Schemas** - Works with any MongoDB collection instantly
- ✅ **Dynamic Querying** - Filter, search, sort any field in any collection
- ✅ **Advanced Filtering** - Exact match, ranges (gte/lte), date ranges, regex search
- ✅ **Pagination** - Configurable limits with skip/limit
- ✅ **Aggregations** - Group by any field, sum, count, average, min, max
- ✅ **Date-Based Analytics** - Group by day/month/year intervals
- ✅ **Smart Joins** - $lookup between any collections dynamically
- ✅ **Multi-Join Support** - Chain multiple joins in one query
- ✅ **Dashboard KPIs** - Get count, sum, avg, top values, trends
- ✅ **Security First** - Collection whitelist, input validation, injection prevention
- ✅ **MVC Architecture** - Clean separation of concerns
- ✅ **Production Ready** - Error handling, logging, health checks

---

## 📁 Project Structure

```
admin-dashboard-api/
├── config/
│   └── db.js                  # MongoDB/Mongoose connection
├── controllers/
│   ├── queryController.js     # Query & filtering logic
│   ├── aggregateController.js # Grouping & stats
│   ├── joinController.js      # Joins & lookups
│   └── dashboardController.js # KPIs & metrics
├── middleware/
│   ├── errorHandler.js        # Global error handling
│   └── validateRequest.js     # Request validation
├── routes/
│   └── api.js                 # All API endpoints
├── utils/
│   ├── validators.js          # Input validation & sanitization
│   └── queryBuilder.js        # Dynamic query builder
├── app.js                     # Express app setup
├── server.js                  # Server entry point
├── .env                       # Environment variables
├── package.json               # Dependencies
├── ENDPOINTS.md               # Complete API documentation
├── API_COLLECTION.json        # Postman/Insomnia collection
└── README.md                  # This file
```

---

## 🔧 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

Installs: `express`, `mongoose`, `cors`, `dotenv`, `validator`

### 2. Configure Environment

Create/update `.env` file:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/admin_dashboard
# or for MongoDB Atlas:
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/admin_dashboard

# Server
PORT=5000
NODE_ENV=development

# Collection Whitelist (security)
ALLOWED_COLLECTIONS=invoices,products,users,orders,customers,transactions,payments,logs

# Pagination
DEFAULT_LIMIT=10
MAX_LIMIT=100

# API Timeout
API_TIMEOUT=30000
```

### 3. Start Server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server will start on `http://localhost:5000`

---

## 🔒 Security Features

### Collection Whitelist
Only whitelisted collections can be queried:
```env
ALLOWED_COLLECTIONS=invoices,products,users,orders,customers
```

### Input Validation
- Field names: alphanumeric, underscore, dots (nested fields only)
- Regex patterns: escaped to prevent ReDoS attacks
- Numeric values: parsed and validated
- Dates: ISO format validation
- Pagination: enforced limits (max 100)

### Protection Against Injection
- All filter objects sanitized
- Field names validated before use in aggregation
- Regex patterns escaped
- Collection names checked against whitelist

---

## 📚 API Overview

### Core Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/api/query` | Get records with filters & pagination |
| `POST` | `/api/query/count` | Count matching records |
| `POST` | `/api/query/distinct` | Get distinct field values |
| `POST` | `/api/aggregate/group` | Group by field with aggregations |
| `POST` | `/api/aggregate/date-group` | Group by date intervals |
| `POST` | `/api/aggregate/stats` | Statistics (sum, avg, min, max) |
| `POST` | `/api/join` | Join 2 collections |
| `POST` | `/api/join/multi` | Chain multiple joins |
| `POST` | `/api/dashboard/kpis` | Get KPI metrics |
| `POST` | `/api/dashboard/overview` | Quick collection overview |
| `GET` | `/api/dashboard/health` | Database health check |
| `GET` | `/api/health` | Server health check |

---

## 💡 Common Examples

### Example 1: Get All Invoices (Paginated)

**Request:**
```json
POST /api/query
{
  "collection": "invoices",
  "page": 1,
  "limit": 10
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    { "_id": "...", "invoiceId": "INV-001", "amount": 500, "status": "paid" },
    { "_id": "...", "invoiceId": "INV-002", "amount": 1200, "status": "pending" }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 165,
    "totalPages": 17
  }
}
```

---

### Example 2: Filter with Multiple Conditions

**Request:**
```json
POST /api/query
{
  "collection": "invoices",
  "filters": { "status": "paid" },
  "range": {
    "amount": { "gte": 100, "lte": 5000 }
  },
  "date": {
    "field": "createdAt",
    "from": "2024-01-01",
    "to": "2024-12-31"
  },
  "search": {
    "field": "customer_name",
    "value": "john",
    "caseSensitive": false
  },
  "sort": { "amount": -1 },
  "page": 1,
  "limit": 20
}
```

---

### Example 3: Group by Status with Aggregations

**Request:**
```json
POST /api/aggregate/group
{
  "collection": "invoices",
  "groupBy": "status",
  "aggregations": {
    "count": true,
    "sum": ["amount", "tax"],
    "avg": ["amount"]
  },
  "filters": { "year": 2024 }
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "paid",
      "count": 120,
      "sum_amount": 450000,
      "sum_tax": 45000,
      "avg_amount": 3750
    },
    {
      "_id": "pending",
      "count": 45,
      "sum_amount": 125000,
      "sum_tax": 12500,
      "avg_amount": 2777.78
    }
  ]
}
```

---

### Example 4: Monthly Revenue Trend

**Request:**
```json
POST /api/aggregate/date-group
{
  "collection": "invoices",
  "dateField": "createdAt",
  "interval": "month",
  "aggregations": {
    "count": true,
    "sum": ["amount"]
  },
  "filters": { "status": "paid" }
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": { "year": 2024, "month": 1 },
      "count": 15,
      "sum_amount": 45000
    },
    {
      "_id": { "year": 2024, "month": 2 },
      "count": 18,
      "sum_amount": 52000
    }
  ]
}
```

---

### Example 5: Join Collections (Invoices + Customers)

**Request:**
```json
POST /api/join
{
  "collection": "invoices",
  "localField": "customerId",
  "lookupCollection": "customers",
  "foreignField": "_id",
  "resultField": "customerInfo",
  "filters": { "status": "paid" },
  "page": 1,
  "limit": 10
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "invoiceId": "INV-001",
      "customerId": "CUST-123",
      "amount": 500,
      "customerInfo": [
        {
          "_id": "CUST-123",
          "name": "John Doe",
          "email": "john@example.com"
        }
      ]
    }
  ]
}
```

---

### Example 6: Dashboard KPIs

**Request:**
```json
POST /api/dashboard/kpis
{
  "collection": "invoices",
  "metrics": [
    { "type": "count" },
    { "type": "sum", "field": "amount" },
    { "type": "avg", "field": "amount" },
    { "type": "top", "field": "status", "limit": 5 },
    { "type": "trend", "dateField": "createdAt" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "kpis": {
    "count": 165,
    "sum_amount": 575000,
    "avg_amount": 3484.85,
    "top_status": [
      { "_id": "paid", "count": 120 },
      { "_id": "pending", "count": 30 },
      { "_id": "overdue", "count": 15 }
    ],
    "trend": [
      { "_id": { "year": 2024, "month": 1 }, "count": 15 },
      { "_id": { "year": 2024, "month": 2 }, "count": 18 }
    ]
  }
}
```

---

## 🔧 How It Works (Under the Hood)

### 1. Query Builder (`utils/queryBuilder.js`)

Dynamically constructs MongoDB queries:
- **buildQuery()** - Creates filter objects from user input
- **buildSort()** - Creates sort specifications
- **buildProjection()** - Selects which fields to return
- **buildGroupPipeline()** - Group with aggregations
- **buildDateGroupPipeline()** - Date-based grouping
- **buildLookupStage()** - Join specifications
- **buildPaginationStages()** - Skip & limit stages

### 2. Validators (`utils/validators.js`)

Ensures security & validity:
- **isValidCollection()** - Checks whitelist
- **sanitizeFieldName()** - Validates field names
- **validatePagination()** - Enforces limits
- **sanitizeRegexPattern()** - Prevents ReDoS
- **sanitizeFilters()** - Cleans filter objects
- **validateAggregationStage()** - Validates pipeline stages

### 3. Controllers

Each controller handles one responsibility:
- **queryController.js** - Query/filter/search/pagination
- **aggregateController.js** - Grouping & aggregations
- **joinController.js** - Joins & lookups
- **dashboardController.js** - KPIs & metrics

### 4. Routes (`routes/api.js`)

Organizes endpoints by feature:
- `/api/query/*` - Querying
- `/api/aggregate/*` - Aggregations
- `/api/join/*` - Joins
- `/api/dashboard/*` - Dashboards

---

## 📊 Use Cases

### Sales Analytics
```json
POST /api/aggregate/group
{
  "collection": "invoices",
  "groupBy": "status",
  "aggregations": {
    "count": true,
    "sum": ["amount"]
  }
}
```

### Customer Insights
```json
POST /api/join
{
  "collection": "customers",
  "localField": "_id",
  "lookupCollection": "invoices",
  "foreignField": "customerId",
  "resultField": "invoices"
}
```

### Revenue Trends
```json
POST /api/aggregate/date-group
{
  "collection": "invoices",
  "dateField": "createdAt",
  "interval": "month",
  "aggregations": {
    "sum": ["amount"]
  },
  "filters": { "status": "paid" }
}
```

### Inventory Reports
```json
POST /api/aggregate/group
{
  "collection": "products",
  "groupBy": "category",
  "aggregations": {
    "count": true,
    "sum": ["quantity", "value"]
  }
}
```

---

## 🐛 Troubleshooting

### "Invalid collection name"
- Check your collection name is in `ALLOWED_COLLECTIONS` in `.env`
- Collection names are case-sensitive

### "Database not connected"
- Verify `MONGO_URI` in `.env` is correct
- Check MongoDB is running
- Test connection: `GET /api/dashboard/health`

### No results returned
- Verify collection has documents
- Check filter conditions are correct
- Try without filters first

### Slow queries on large collections
- Add MongoDB indexes on frequently queried fields
- Reduce `limit` parameter
- Add more specific `filters` to reduce result set

---

## 📖 Complete Documentation

For detailed endpoint documentation with all parameters and examples, see [ENDPOINTS.md](./ENDPOINTS.md)

Import API collection into Postman/Insomnia: [API_COLLECTION.json](./API_COLLECTION.json)

---

## 🚀 Deployment

### Before Going Live
1. Set `NODE_ENV=production` in `.env`
2. Use MongoDB Atlas (cloud) for reliability
3. Enable collection whitelist
4. Set strong database credentials
5. Enable HTTPS/TLS
6. Add rate limiting (use express-ratelimit)
7. Add authentication/authorization middleware
8. Enable CORS properly (specific origins)
9. Add request logging
10. Set up monitoring & alerts

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

```bash
docker build -t admin-dashboard-api .
docker run -p 5000:5000 \
  -e MONGO_URI=mongodb://host:27017/admin_dashboard \
  -e NODE_ENV=production \
  admin-dashboard-api
```

---

## 📝 License

MIT

---

## 🤝 Contributing

This is a starter template. Extend with:
- Authentication (JWT)
- Authorization (roles/permissions)
- Rate limiting
- Request logging
- Advanced caching
- Data export (CSV, Excel)
- Webhooks
- Real-time updates (WebSockets)

---

## 📞 Support

For issues or questions, refer to [ENDPOINTS.md](./ENDPOINTS.md) or check server logs.

---

**Built with ❤️ for powerful, flexible admin dashboards**"# data-query-BE" 

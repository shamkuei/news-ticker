# API Reference

## Base URL
```
http://localhost:3000
```

## News Endpoints

### GET /api/news
Get all news items (sorted by creation date, newest first)

**Response (200):**
```json
{
  "data": [
    {
      "id": "news_1234567890_abc123",
      "headline": "Breaking News!",
      "content": "Full content here...",
      "category": "breaking",
      "priority": "urgent",
      "isActive": true,
      "createdAt": "2026-03-30T10:00:00.000Z",
      "updatedAt": "2026-03-30T10:00:00.000Z"
    }
  ]
}
```

### GET /api/news/:id
Get a single news item by ID

**Response (200):**
```json
{
  "data": {
    "id": "news_1234567890_abc123",
    "headline": "Breaking News!",
    "content": "Full content here...",
    "category": "breaking",
    "priority": "urgent",
    "isActive": true,
    "createdAt": "2026-03-30T10:00:00.000Z",
    "updatedAt": "2026-03-30T10:00:00.000Z"
  }
}
```

**Error (404):**
```json
{
  "error": "Resource not found"
}
```

### POST /api/news
Create a new news item

**Request Body:**
```json
{
  "headline": "Breaking News!",
  "content": "Full content here...",
  "category": "breaking",
  "priority": "urgent"
}
```

**Fields:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| headline | string | Yes | News headline |
| content | string | Yes | Full content |
| category | enum | Yes | breaking, politics, business, technology, sports, entertainment |
| priority | enum | No | low, normal (default), high, urgent |

**Response (201):**
```json
{
  "data": {
    "id": "news_1234567890_abc123",
    "headline": "Breaking News!",
    "content": "Full content here...",
    "category": "breaking",
    "priority": "urgent",
    "isActive": true,
    "createdAt": "2026-03-30T10:00:00.000Z",
    "updatedAt": "2026-03-30T10:00:00.000Z"
  }
}
```

**Triggers:** Emits `news.created` event

### PATCH /api/news/:id
Update an existing news item

**Request Body (all fields optional):**
```json
{
  "headline": "Updated Headline",
  "content": "Updated content",
  "category": "business",
  "priority": "high",
  "isActive": false
}
```

**Response (200):**
```json
{
  "data": {
    "id": "news_1234567890_abc123",
    "headline": "Updated Headline",
    "content": "Updated content",
    "category": "business",
    "priority": "high",
    "isActive": false,
    "createdAt": "2026-03-30T10:00:00.000Z",
    "updatedAt": "2026-03-30T10:05:00.000Z"
  }
}
```

**Triggers:** Emits `news.updated` event

### DELETE /api/news/:id
Delete a news item

**Response (204):** No content

**Triggers:** Emits `news.deleted` event

---

## Ticker Endpoints

### GET /api/ticker
Get all ticker items sorted by priority (URGENT → HIGH → NORMAL → LOW)

**Response (200):**
```json
{
  "data": [
    {
      "id": "news_123",
      "headline": "URGENT: Breaking News!",
      "category": "breaking",
      "priority": "urgent",
      "addedAt": "2026-03-30T10:00:00.000Z"
    },
    {
      "id": "news_456",
      "headline": "Stock Market Update",
      "category": "business",
      "priority": "high",
      "addedAt": "2026-03-30T09:30:00.000Z"
    }
  ],
  "count": 2
}
```

### GET /api/ticker/status
Get ticker queue statistics

**Response (200):**
```json
{
  "data": {
    "totalItems": 5,
    "itemsByPriority": {
      "urgent": 1,
      "high": 2,
      "normal": 2,
      "low": 0
    }
  }
}
```

### DELETE /api/ticker
Clear all ticker items

**Response (204):** No content

---

## Enums

### NewsCategory
```
breaking | politics | business | technology | sports | entertainment
```

### NewsPriority
```
low | normal | high | urgent
```

---

## Event Payloads

### news.created
```json
{
  "timestamp": "2026-03-30T10:00:00.000Z",
  "news": {
    "id": "news_123",
    "headline": "Breaking News!",
    "category": "breaking",
    "priority": "urgent"
  }
}
```

### news.updated
```json
{
  "timestamp": "2026-03-30T10:05:00.000Z",
  "news": {
    "id": "news_123",
    "headline": "Updated Headline",
    "category": "business",
    "priority": "high",
    "isActive": false
  }
}
```

### news.deleted
```json
{
  "timestamp": "2026-03-30T10:10:00.000Z",
  "newsId": "news_123"
}
```

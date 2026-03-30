# Realtime News Ticker System

A scalable, event-driven news ticker backend built with Node.js, TypeScript, and Express.

## Overview

This project is a **modular monorepo** backend for a realtime news ticker system. It features:
- **Feature-based modular architecture** (not MVC)
- **Event-driven design** using Node.js EventEmitter
- **Priority-based ticker queue** (URGENT > HIGH > NORMAL > LOW)
- **Type-safe** with TypeScript throughout
- **Extensible** - ready for microservices migration

## Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Express   │─────▶│   News      │─────▶│  Event Bus  │
│    API      │      │   Service   │      │ (Emitter)   │
└─────────────┘      └─────────────┘      └─────────────┘
                                                 │
                                                 ▼
                                          ┌─────────────┐
                                          │   Ticker    │
                                          │   Service   │
                                          │ (Queue)     │
                                          └─────────────┘
```

## Folder Structure

```
apps/backend/
├── src/
│   ├── core/                    # Core infrastructure
│   │   ├── config/              # Environment configuration
│   │   ├── logger/              # Logging utility
│   │   ├── errors/              # Custom error classes
│   │   └── event-bus/           # Event system (EventEmitter)
│   │
│   ├── features/                # Feature modules
│   │   ├── news/                # News CRUD operations
│   │   │   ├── controller/      # HTTP handlers
│   │   │   ├── service/         # Business logic
│   │   │   ├── repository/      # Data access (in-memory)
│   │   │   ├── model/           # Domain models & DTOs
│   │   │   └── routes.ts        # Route definitions
│   │   │
│   │   └── ticker/              # Ticker queue management
│   │       ├── controller/      # HTTP handlers
│   │       ├── service/         # Queue management
│   │       ├── model/           # Ticker types
│   │       ├── listeners/       # Event Bus listeners
│   │       └── routes.ts        # Route definitions
│   │
│   ├── infrastructure/          # External integrations (DB, cache, etc.)
│   ├── shared/                  # Shared utilities & middleware
│   ├── app.ts                   # Express app factory
│   └── server.ts                # Entry point
│
├── package.json
└── tsconfig.json
```

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Runtime | Node.js |
| Language | TypeScript |
| Framework | Express |
| Events | Node.js EventEmitter |
| Storage | In-memory (Map) |

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm (recommended) or npm

### Installation

```bash
cd apps/backend
pnpm install
```

### Development

```bash
pnpm dev       # Start with hot reload (tsx watch)
pnpm build     # Compile TypeScript
pnpm start     # Run compiled code
```

### Server Default

```
Port: 3000
URL: http://localhost:3000
```

## API Endpoints

### Health Check
```
GET /health
```

### News API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/news` | Get all news |
| GET | `/api/news/:id` | Get single news |
| POST | `/api/news` | Create news |
| PATCH | `/api/news/:id` | Update news |
| DELETE | `/api/news/:id` | Delete news |

### Ticker API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/ticker` | Get ticker items (sorted) |
| GET | `/api/ticker/status` | Get queue statistics |
| DELETE | `/api/ticker` | Clear all items |

## API Usage Examples

### Create News

```bash
curl -X POST http://localhost:3000/api/news \
  -H "Content-Type: application/json" \
  -d '{
    "headline": "Breaking News!",
    "content": "Something important happened",
    "category": "breaking",
    "priority": "urgent"
  }'
```

### Get All News

```bash
curl http://localhost:3000/api/news
```

### Get Ticker Items

```bash
curl http://localhost:3000/api/ticker
```

## Event System

### Events Emitted

| Event | Payload | Trigger |
|-------|---------|---------|
| `news.created` | `{ timestamp, news }` | News created |
| `news.updated` | `{ timestamp, news }` | News updated |
| `news.deleted` | `{ timestamp, newsId }` | News deleted |

### Event Flow

```
User Request → Controller → Service → Repository
                                           │
                                           ▼
                                    Event Bus emits
                                           │
                                           ▼
                                    Ticker Listener
                                           │
                                           ▼
                                    Ticker Queue updates
```

## Priority Queue

Items are sorted by priority:

```
URGENT (highest)
    ↓
HIGH
    ↓
NORMAL
    ↓
LOW (lowest)
```

Within same priority, newer items appear first.

## Roadmap

- [ ] WebSocket support for realtime updates
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Redis for distributed caching
- [ ] Kafka/NATS for event streaming
- [ ] Microservices extraction
- [ ] Frontend (Next.js)

## License

MIT

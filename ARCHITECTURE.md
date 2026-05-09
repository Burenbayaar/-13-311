# ARCHITECTURE.md — URL Shortener

## Системийн бүтэц

### Layer Diagram
```mermaid
graph TD
    Client["🖥️ Browser / Client"]
    Frontend["Frontend Layer\nHTML + CSS + JS\nsrc/public/"]
    API["API Layer\nExpress Routes\nsrc/routes/"]
    MW["Middleware Layer\nValidation + Rate Limit\nsrc/middleware/"]
    Model["Model Layer\nData Access\nsrc/models/"]
    DB["💾 SQLite Database\nurls.db"]

    Client --> Frontend
    Frontend --> API
    API --> MW
    MW --> Model
    Model --> DB
```

### Request Flow — URL Богиносгох
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as API /api/shorten
    participant V as Validator
    participant M as UrlModel
    participant D as SQLite

    U->>F: URL оруулна
    F->>A: POST /api/shorten
    A->>V: URL validate хийх
    V-->>A: OK / Error
    A->>M: createUrl(longUrl)
    M->>D: INSERT INTO urls
    D-->>M: rowId
    M-->>A: shortCode
    A-->>F: { shortUrl, code }
    F-->>U: Богино URL харуулна
```

### Request Flow — Redirect
```mermaid
sequenceDiagram
    participant U as User
    participant A as GET /:code
    participant M as UrlModel
    participant D as SQLite

    U->>A: GET /abc123
    A->>M: findByCode('abc123')
    M->>D: SELECT url WHERE code=?
    D-->>M: longUrl / null
    alt URL олдсон
        M-->>A: { longUrl, clicks }
        A->>M: incrementClicks('abc123')
        A-->>U: 302 Redirect → longUrl
    else URL олдоогүй
        A-->>U: 404 Not Found
    end
```

### Module Diagram
```mermaid
graph LR
    subgraph Routes
        R1["urlRoutes.js\nPOST /api/shorten\nGET /api/urls\nDELETE /api/urls/:code\nGET /api/stats/:code"]
        R2["redirectRoutes.js\nGET /:code"]
    end

    subgraph Middleware
        M1["validator.js\nURL format check\nLength check"]
        M2["rateLimiter.js\n100 req/15min"]
        M3["errorHandler.js\nCentral error handler"]
    end

    subgraph Models
        DB1["urlModel.js\ncreateUrl()\nfindByCode()\ngetAllUrls()\ndeleteUrl()\nincrementClicks()"]
    end

    subgraph Database
        D1["database.js\nSQLite connection\nSchema init"]
    end

    R1 --> M1
    R1 --> M2
    R2 --> M2
    R1 --> DB1
    R2 --> DB1
    DB1 --> D1
```

## Database Schema
```mermaid
erDiagram
    URLS {
        INTEGER id PK
        TEXT short_code UK
        TEXT long_url
        INTEGER clicks
        TEXT created_at
        TEXT expires_at
    }
```

## Folder Structure
```
partB/
├── src/
│   ├── app.js              # Express app setup
│   ├── server.js           # Entry point
│   ├── database.js         # SQLite connection + schema
│   ├── routes/
│   │   ├── urlRoutes.js    # /api/* endpoints
│   │   └── redirectRoutes.js # /:code redirect
│   ├── models/
│   │   └── urlModel.js     # Data access layer
│   ├── middleware/
│   │   ├── validator.js    # Input validation
│   │   ├── rateLimiter.js  # Rate limiting
│   │   └── errorHandler.js # Error handling
│   └── public/
│       ├── index.html      # Frontend
│       ├── style.css
│       └── app.js
└── tests/
    ├── url.test.js
    ├── redirect.test.js
    └── model.test.js
```

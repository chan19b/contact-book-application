# Architecture Overview

## System Design

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + Vite)                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages: LoginPage                                    │   │
│  │  Components: OrgList, ContactTable, ContactForm      │   │
│  │  API Client: axios with token management            │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────���┬────────────────────────────────────┘
                         │ HTTP/REST
                         │ (axios)
┌────────────────────────▼────────────────────────────────────┐
│                  Backend (NestJS)                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Controllers: Auth, Orgs, Contacts                   │   │
│  │  Services: Business logic                            │   │
│  │  Guards: JWT authentication                          │   │
│  │  Schemas: Mongoose models                            │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │ Mongoose ODM
                         │
┌────────────────────────▼────────────────────────────────────┐
│              MongoDB Atlas (Cloud Database)                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Collections: users, orgs, contacts                  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

### Folder Structure

```
src/
├── api/                    # API client layer
│   ├── client.ts          # Axios instance with token management
│   ├── auth.ts            # Auth endpoints
│   ├── orgs.ts            # Orgs endpoints
│   ├── contacts.ts        # Contacts endpoints
│   └── index.ts           # Barrel export
│
├── pages/                  # Page-level components
│   └── LoginPage.tsx      # Authentication page
│
├── components/             # Reusable components
│   ├── OrgList.tsx        # Organization list and selector
│   ├── ContactTable.tsx   # Contact data grid
│   └── ContactForm.tsx    # Contact form modal
│
├── App.tsx                # Main app component
├── main.tsx               # React entry point
└── index.css              # Global styles
```

### Data Flow

```
User Action
    ↓
Component (React Hook)
    ↓
API Client (axios)
    ↓
Backend Endpoint
    ↓
Service (Business Logic)
    ↓
MongoDB
    ↓
Response → Component State → UI Update
```

### Component Hierarchy

```
App
├── LoginPage (if not authenticated)
└── (if authenticated)
    ├── AppBar (Logout button)
    └── Container
        ├── OrgList (sidebar)
        │   └── Organization selection
        └── ContactTable (main)
            ├── DataGrid (contact list)
            └── ContactForm (modal)
```

## Backend Architecture

### Folder Structure

```
src/
├── auth/                   # Authentication module
│   ├── auth.module.ts     # Module definition
│   ├── auth.service.ts    # Auth business logic
│   ├── auth.controller.ts # Auth endpoints
│   ├── user.schema.ts     # User model
│   └── jwt.guard.ts       # JWT protection
│
├── orgs/                   # Organizations module
│   ├── orgs.module.ts
│   ├─�� orgs.service.ts
│   ├── orgs.controller.ts
│   └── schemas/
│       └── org.schema.ts
│
├── contacts/               # Contacts module
│   ├── contacts.module.ts
│   ├── contacts.service.ts
│   ├── contacts.controller.ts
│   └── schemas/
│       └── contact.schema.ts
│
├── app.module.ts          # Root module
└── main.ts                # Application entry point
```

### Request Flow

```
HTTP Request
    ↓
Controller (Route Handler)
    ↓
JwtGuard (Authentication)
    ↓
Service (Business Logic)
    ↓
Mongoose Model (Database)
    ↓
MongoDB
    ↓
Response (JSON)
```

### Module Dependencies

```
AppModule
├── AuthModule
│   └── JwtModule
├── OrgsModule
│   └── MongooseModule (Org)
└── ContactsModule
    └── MongooseModule (Contact)
```

## Database Schema

### Users Collection

```typescript
{
  _id: ObjectId,
  email: string (unique, lowercase),
  passwordHash: string,
  createdAt: Date,
  updatedAt: Date
}
```

### Organizations Collection

```typescript
{
  _id: ObjectId,
  name: string (unique, trimmed),
  createdAt: Date,
  updatedAt: Date
}
```

### Contacts Collection

```typescript
{
  _id: ObjectId,
  firstName: string (trimmed),
  lastName: string (trimmed),
  email: string (required, lowercase),
  phone?: string (optional),
  orgId: ObjectId (reference to Org),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication Flow

```
1. User Registration
   ├── POST /auth/register
   ├── Hash password with bcrypt
   ├── Store user in MongoDB
   └── Return user ID

2. User Login
   ├── POST /auth/login
   ├── Find user by email
   ├── Compare password with hash
   ├── Generate JWT token
   └── Return token

3. Protected Requests
   ├── Client sends: Authorization: Bearer <token>
   ├── JwtGuard verifies token
   ├── Extract user info from token
   └── Allow request to proceed
```

## API Endpoints

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | No | Register new user |
| POST | `/auth/login` | No | Login user |

### Organizations

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/orgs` | Yes | List all organizations |
| POST | `/orgs` | Yes | Create organization |
| DELETE | `/orgs/:id` | Yes | Delete organization |

### Contacts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/contacts` | Yes | List contacts (optionally filtered) |
| GET | `/contacts?orgId=:id` | Yes | List contacts by organization |
| POST | `/contacts` | Yes | Create contact |
| PUT | `/contacts/:id` | Yes | Update contact |
| DELETE | `/contacts/:id` | Yes | Delete contact |

## Error Handling

### Frontend

- Try-catch blocks in async operations
- User-friendly error messages in UI
- Error state management in components
- Alert components for error display

### Backend

- NestJS exception filters
- HTTP status codes (400, 401, 404, 500)
- Structured error responses
- Validation at controller level

## Security Considerations

### Frontend

- JWT token stored in localStorage
- Token sent in Authorization header
- CORS configuration
- Input validation before submission

### Backend

- Password hashing with bcrypt (10 rounds)
- JWT token verification
- JwtGuard for route protection
- MongoDB connection string in environment variables
- Input sanitization via Mongoose schemas

## Performance Optimizations

### Frontend

- Component memoization (React.memo)
- Lazy loading with React.lazy
- Efficient state management
- DataGrid pagination

### Backend

- Database indexing on frequently queried fields
- Lean queries for read-only operations
- Pagination support
- Connection pooling via Mongoose

## Scalability Considerations

### Current Architecture

- Single backend instance
- Single MongoDB instance
- Stateless API design
- JWT-based authentication (no sessions)

### Future Improvements

- Load balancing for multiple backend instances
- MongoDB replica sets for high availability
- Caching layer (Redis)
- API rate limiting
- Database sharding for large datasets
- CDN for static assets

# Project Structure

## Complete Directory Tree

```
contact-book/
│
├── 📄 README.md                    # Project overview and features
├── 📄 SETUP.md                     # Installation and setup guide
├── 📄 ARCHITECTURE.md              # System design and architecture
├── 📄 GUIDE.md                     # Developer guide with examples
├── 📄 PROJECT_STRUCTURE.md         # This file
├── 📄 .gitignore                   # Git ignore rules
├── 🔧 start.sh                     # Quick start script (macOS/Linux)
├── 🔧 start.bat                    # Quick start script (Windows)
│
├── 📁 server/                      # NestJS Backend
│   ├── 📄 package.json             # Dependencies and scripts
│   ├── 📄 tsconfig.json            # TypeScript configuration
│   ├── 📄 .env.example             # Environment variables template
│   │
│   └── 📁 src/
│       ├── 📄 main.ts              # Application entry point
│       ├── 📄 app.module.ts        # Root module
│       │
│       ├── 📁 auth/                # Authentication Module
│       │   ├── 📄 auth.module.ts
│       │   ├── 📄 auth.service.ts
│       │   ├── 📄 auth.controller.ts
│       │   ├── 📄 user.schema.ts
│       │   └── 📄 jwt.guard.ts
│       │
│       ├── 📁 orgs/                # Organizations Module
│       │   ├── 📄 orgs.module.ts
│       │   ├── 📄 orgs.service.ts
│       │   ├── 📄 orgs.controller.ts
│       │   └── 📁 schemas/
│       │       └── 📄 org.schema.ts
│       │
│       └── 📁 contacts/            # Contacts Module
│           ├── 📄 contacts.module.ts
│           ├── 📄 contacts.service.ts
│           ├── 📄 contacts.controller.ts
│           └── 📁 schemas/
│               └── 📄 contact.schema.ts
│
└── 📁 client/                      # React + Vite Frontend
    ├── 📄 package.json             # Dependencies and scripts
    ├── 📄 tsconfig.json            # TypeScript configuration
    ├── 📄 tsconfig.node.json       # TypeScript for Vite config
    ├── 📄 vite.config.ts           # Vite build configuration
    ├── 📄 tailwind.config.js       # Tailwind CSS configuration
    ├── 📄 postcss.config.js        # PostCSS configuration
    ├── 📄 index.html               # HTML template
    │
    └── 📁 src/
        ├── 📄 main.tsx             # React entry point
        ├── 📄 App.tsx              # Main app component
        ├── 📄 index.css            # Global styles
        │
        ├── 📁 api/                 # API Client Layer
        │   ├── 📄 client.ts        # Axios instance with token management
        │   ├── 📄 auth.ts          # Authentication endpoints
        │   ├── 📄 orgs.ts          # Organizations endpoints
        │   ├── 📄 contacts.ts      # Contacts endpoints
        │   └── 📄 index.ts         # Barrel export
        │
        ├── 📁 pages/               # Page Components
        │   └── 📄 LoginPage.tsx    # Authentication page
        │
        └── 📁 components/          # Reusable Components
            ├── �� OrgList.tsx      # Organization list and selector
            ├── 📄 ContactTable.tsx # Contact data grid
            └── 📄 ContactForm.tsx  # Contact form modal
```

## File Descriptions

### Root Level

| File | Purpose |
|------|---------|
| `README.md` | Project overview, features, and quick start |
| `SETUP.md` | Detailed installation guide with troubleshooting |
| `ARCHITECTURE.md` | System design, data flow, and database schema |
| `GUIDE.md` | Complete developer guide with code examples |
| `PROJECT_STRUCTURE.md` | This file - directory structure overview |
| `.gitignore` | Git ignore rules for version control |
| `start.sh` | Bash script to start both servers (macOS/Linux) |
| `start.bat` | Batch script to start both servers (Windows) |

### Backend (server/)

#### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies and scripts |
| `tsconfig.json` | TypeScript compiler options |
| `.env.example` | Environment variables template |

#### Source Files (src/)

| File | Purpose |
|------|---------|
| `main.ts` | Application bootstrap and server startup |
| `app.module.ts` | Root module that imports all feature modules |

#### Auth Module (src/auth/)

| File | Purpose |
|------|---------|
| `auth.module.ts` | Module definition with imports and providers |
| `auth.service.ts` | Business logic for registration and login |
| `auth.controller.ts` | HTTP endpoints for auth operations |
| `user.schema.ts` | Mongoose schema for User model |
| `jwt.guard.ts` | Route protection middleware for JWT validation |

#### Orgs Module (src/orgs/)

| File | Purpose |
|------|---------|
| `orgs.module.ts` | Module definition |
| `orgs.service.ts` | Business logic for organization CRUD |
| `orgs.controller.ts` | HTTP endpoints for org operations |
| `schemas/org.schema.ts` | Mongoose schema for Organization model |

#### Contacts Module (src/contacts/)

| File | Purpose |
|------|---------|
| `contacts.module.ts` | Module definition |
| `contacts.service.ts` | Business logic for contact CRUD |
| `contacts.controller.ts` | HTTP endpoints for contact operations |
| `schemas/contact.schema.ts` | Mongoose schema for Contact model |

### Frontend (client/)

#### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies and scripts |
| `tsconfig.json` | TypeScript compiler options for source code |
| `tsconfig.node.json` | TypeScript compiler options for config files |
| `vite.config.ts` | Vite build tool configuration |
| `tailwind.config.js` | Tailwind CSS configuration |
| `postcss.config.js` | PostCSS configuration for Tailwind |
| `index.html` | HTML template for React app |

#### Source Files (src/)

| File | Purpose |
|------|---------|
| `main.tsx` | React application entry point |
| `App.tsx` | Main app component with routing logic |
| `index.css` | Global styles and Tailwind directives |

#### API Layer (src/api/)

| File | Purpose |
|------|---------|
| `client.ts` | Axios instance with token management |
| `auth.ts` | Authentication API endpoints |
| `orgs.ts` | Organizations API endpoints |
| `contacts.ts` | Contacts API endpoints with types |
| `index.ts` | Barrel export for clean imports |

#### Pages (src/pages/)

| File | Purpose |
|------|---------|
| `LoginPage.tsx` | Login/Register page component |

#### Components (src/components/)

| File | Purpose |
|------|---------|
| `OrgList.tsx` | Organization list with add/remove functionality |
| `ContactTable.tsx` | Contact data grid with CRUD operations |
| `ContactForm.tsx` | Modal form for creating/editing contacts |

## Module Dependencies

```
AppModule
├── AuthModule
│   ├── MongooseModule (User)
│   └── JwtModule
├── OrgsModule
│   └── MongooseModule (Org)
└── ContactsModule
    └── MongooseModule (Contact)
```

## Component Hierarchy

```
App
├── AppBar
│   └── Logout Button
├── Container
│   ├── OrgList (Sidebar)
│   │   ├── TextField (New Org)
│   │   ├── Button (Add)
│   │   └── List
│   │       ├── ListItem (All Organizations)
│   │       └── ListItem[] (Organizations)
│   │           └── Button (Delete)
│   └── ContactTable (Main)
│       ├── Button (Add Contact)
│       ├── DataGrid (Contacts)
│       │   ├── Column (First Name)
│       │   ├── Column (Last Name)
│       │   ├── Column (Phone)
│       │   ├── Column (Email)
│       │   │   └── IconButton (Mail)
│       │   └── Column (Actions)
│       │       ├── IconButton (Edit)
│       │       └── IconButton (Delete)
│       └── ContactForm (Modal)
│           ├── TextField (First Name)
│           ├── TextField (Last Name)
│           ├── TextField (Email)
│           ├── TextField (Phone)
│           ├── Button (Cancel)
│           └── Button (Save)
└── LoginPage (if not authenticated)
    ├── TextField (Email)
    ├── TextField (Password)
    ├── Button (Login/Register)
    └── Button (Toggle Mode)
```

## Data Flow

### Authentication Flow

```
LoginPage
  ↓
authApi.register() or authApi.login()
  ↓
POST /auth/register or /auth/login
  ↓
AuthController
  ↓
AuthService
  ↓
MongoDB (User collection)
  ↓
Response with JWT token
  ↓
setToken() - Store in localStorage
  ↓
App component - Set loggedIn state
```

### Organization Flow

```
OrgList Component
  ↓
orgsApi.list() / orgsApi.create() / orgsApi.remove()
  ↓
GET/POST/DELETE /orgs
  ↓
JwtGuard (verify token)
  ↓
OrgsController
  ↓
OrgsService
  ↓
MongoDB (Org collection)
  ↓
Response
  ↓
Update component state
  ↓
Re-render UI
```

### Contact Flow

```
ContactTable Component
  ↓
contactsApi.list() / create() / update() / remove()
  ↓
GET/POST/PUT/DELETE /contacts
  ↓
JwtGuard (verify token)
  ↓
ContactsController
  ↓
ContactsService
  ↓
MongoDB (Contact collection)
  ↓
Response
  ↓
Update component state
  ↓
Re-render DataGrid
```

## Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (optional .env)

```
VITE_API_URL=http://localhost:3000
```

## Build Outputs

### Backend

```
server/
├── dist/                   # Compiled JavaScript
│   ├── main.js
│   ├── app.module.js
│   ├── auth/
│   ├── orgs/
│   └── contacts/
└── node_modules/
```

### Frontend

```
client/
├── dist/                   # Built application
│   ├── index.html
│   ├── assets/
│   │   ├── index-xxx.js
│   │   └── index-xxx.css
└── node_modules/
```

## Development vs Production

### Development

- Backend: `npm run start:dev` (with hot reload)
- Frontend: `npm run dev` (with hot reload)
- Unminified code for debugging
- Source maps available

### Production

- Backend: `npm run build` then `npm run start:prod`
- Frontend: `npm run build` (creates optimized dist/)
- Minified and optimized code
- No source maps

## Key Technologies by Layer

### Frontend Layer
- React 18 (UI)
- Vite (Build)
- TypeScript (Type safety)
- Tailwind CSS (Styling)
- Material-UI (Components)
- Axios (HTTP)

### Backend Layer
- NestJS (Framework)
- TypeScript (Type safety)
- Mongoose (ODM)
- JWT (Auth)
- bcrypt (Security)

### Database Layer
- MongoDB Atlas (Cloud)
- Mongoose (Schema)

## Scalability Considerations

### Current Architecture
- Single backend instance
- Single MongoDB instance
- Stateless API design

### Future Improvements
- Load balancing
- Database replication
- Caching layer (Redis)
- API rate limiting
- Microservices architecture

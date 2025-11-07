# Contact Book Application

A full-stack contact management application built with **React + Vite + Tailwind + MUI** (frontend) and **NestJS + MongoDB** (backend).

## Features

- **User Authentication**: Register and login with JWT tokens
- **Organization Management**: Create, list, and delete organizations
- **Contact Management**: Full CRUD operations on contacts with email and phone support
- **Responsive UI**: Mobile-friendly design with Material-UI and Tailwind CSS
- **Data Grid**: Sortable and filterable contact table
- **Email Integration**: Quick email access via mailto links

## Project Structure

```
contact-book/
├── server/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/          # Authentication module
│   │   ├── orgs/          # Organizations module
│   │   ├── contacts/      # Contacts module
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
└── client/                 # React + Vite Frontend
    ├── src/
    │   ├── api/           # API client and endpoints
    │   ├── pages/         # Page components
    │   ├── components/    # Reusable components
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── tailwind.config.js
```

## Prerequisites

- **Node.js** (v16+) with npm
- **MongoDB Atlas** account (free tier available)
- **VS Code** (optional but recommended)

## Quick Start

### 1. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env and add your MongoDB Atlas connection string
npm install
npm run start:dev
```

The server will run on `http://localhost:3000`

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev
```

The client will run on `http://localhost:5173`

## Environment Variables

### Server (.env)

```
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
CLIENT_ORIGIN=http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Organizations
- `GET /orgs` - List all organizations
- `POST /orgs` - Create organization
- `DELETE /orgs/:id` - Delete organization

### Contacts
- `GET /contacts?orgId=<id>` - List contacts (optionally filtered by org)
- `POST /contacts` - Create contact
- `PUT /contacts/:id` - Update contact
- `DELETE /contacts/:id` - Delete contact

## Demo Credentials

- **Email**: demo@example.com
- **Password**: password

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Material-UI (MUI)** - Component library
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend
- **NestJS** - Node.js framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing

## Development

### Code Quality

Frontend:
```bash
cd client
npm run lint
```

Backend:
```bash
cd server
npm run lint
```

### Building for Production

Frontend:
```bash
cd client
npm run build
```

Backend:
```bash
cd server
npm run build
npm run start:prod
```

## Common Issues

### CORS Errors
Ensure `CLIENT_ORIGIN` in `.env` matches your frontend URL.

### MongoDB Connection Failed
- Verify connection string in `.env`
- Add your IP to MongoDB Atlas Network Access
- Check database user credentials

### Port Already in Use
- Backend: Change port in `src/main.ts`
- Frontend: Vite will use next available port

## Security Notes

- Never commit `.env` files
- Change `JWT_SECRET` in production
- Use HTTPS in production
- Implement rate limiting for production
- Add input validation and sanitization

## Next Steps

- Add role-based access control (RBAC)
- Implement email verification
- Add contact import/export
- Add search and advanced filtering
- Deploy to production (Vercel, Heroku, etc.)

## License

MIT

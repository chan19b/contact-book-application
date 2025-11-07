# Contact Book - Complete Developer Guide

## Table of Contents

1. [Quick Start](#quick-start)
2. [Project Structure](#project-structure)
3. [Frontend Development](#frontend-development)
4. [Backend Development](#backend-development)
5. [API Documentation](#api-documentation)
6. [Common Tasks](#common-tasks)
7. [Troubleshooting](#troubleshooting)

## Quick Start

### Fastest Way to Get Running

**macOS/Linux:**
```bash
cd contact-book
chmod +x start.sh
./start.sh
```

**Windows:**
```bash
cd contact-book
start.bat
```

**Manual Setup:**
```bash
# Terminal 1 - Backend
cd contact-book/server
cp .env.example .env
# Edit .env with MongoDB URI
npm install
npm run start:dev

# Terminal 2 - Frontend
cd contact-book/client
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

### Root Level Files

```
contact-book/
├── README.md              # Project overview
├── SETUP.md              # Installation guide
├── ARCHITECTURE.md       # System design
├── GUIDE.md             # This file
├── .gitignore           # Git ignore rules
├── start.sh             # Quick start script (macOS/Linux)
├── start.bat            # Quick start script (Windows)
├── server/              # NestJS backend
└── client/              # React frontend
```

### Backend Structure

```
server/
├── src/
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.service.ts
│   │   ├── auth.controller.ts
│   │   ├── user.schema.ts
│   │   └── jwt.guard.ts
│   ├── orgs/
│   │   ├── orgs.module.ts
│   │   ├── orgs.service.ts
│   │   ├── orgs.controller.ts
│   │   └── schemas/
│   │       └── org.schema.ts
│   ├── contacts/
│   │   ├── contacts.module.ts
│   │   ├── contacts.service.ts
│   │   ├── contacts.controller.ts
│   │   └── schemas/
│   │       └── contact.schema.ts
│   ├── app.module.ts
│   └── main.ts
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

### Frontend Structure

```
client/
├── src/
│   ├── api/
│   │   ├── client.ts      # Axios configuration
│   │   ├── auth.ts        # Auth endpoints
│   │   ├── orgs.ts        # Orgs endpoints
│   │   ├── contacts.ts    # Contacts endpoints
│   │   └── index.ts       # Exports
│   ├── pages/
│   │   └── LoginPage.tsx
│   ├── components/
│   │   ├── OrgList.tsx
│   │   ├── ContactTable.tsx
│   │   └── ContactForm.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Frontend Development

### Key Technologies

- **React 18**: UI library with hooks
- **Vite**: Fast build tool and dev server
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **Material-UI**: Pre-built components
- **Axios**: HTTP client
- **React Hook Form**: Form state management

### Component Development

#### Creating a New Component

```typescript
// src/components/MyComponent.tsx
import { useState, useEffect } from 'react';
import { Button, Paper } from '@mui/material';

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export default function MyComponent({ title, onAction }: MyComponentProps) {
  const [state, setState] = useState('');

  useEffect(() => {
    // Component initialization
  }, []);

  return (
    <Paper className="p-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <Button onClick={onAction}>Action</Button>
    </Paper>
  );
}
```

#### Using API Client

```typescript
import { contactsApi } from '../api';

// In component
const [contacts, setContacts] = useState([]);

useEffect(() => {
  const fetchContacts = async () => {
    try {
      const { data } = await contactsApi.list();
      setContacts(data);
    } catch (error) {
      console.error('Failed to fetch contacts', error);
    }
  };
  fetchContacts();
}, []);
```

### Styling

#### Tailwind CSS Classes

```tsx
<div className="flex gap-4 p-4 bg-blue-50 rounded-lg">
  <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    Click me
  </button>
</div>
```

#### Material-UI Components

```tsx
import { Button, TextField, Paper, Alert } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

<Paper className="p-4">
  <TextField label="Name" />
  <Button startIcon={<DeleteIcon />}>Delete</Button>
  <Alert severity="error">Error message</Alert>
</Paper>
```

### State Management

The app uses React hooks for state management:

```typescript
// Local component state
const [count, setCount] = useState(0);

// Side effects
useEffect(() => {
  // Run when component mounts or dependencies change
}, [dependency]);

// Async operations
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const fetchData = async () => {
  try {
    setLoading(true);
    const { data } = await api.get('/endpoint');
    // Use data
  } catch (err) {
    setError('Failed to fetch');
  } finally {
    setLoading(false);
  }
};
```

## Backend Development

### Key Technologies

- **NestJS**: Progressive Node.js framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **JWT**: Token-based authentication
- **bcrypt**: Password hashing

### Module Structure

Each feature is organized as a module:

```typescript
// Example: orgs.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Org, OrgSchema } from './schemas/org.schema';
import { OrgsController } from './orgs.controller';
import { OrgsService } from './orgs.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Org.name, schema: OrgSchema }])
  ],
  controllers: [OrgsController],
  providers: [OrgsService],
})
export class OrgsModule {}
```

### Creating a New Endpoint

1. **Define Schema** (if needed):
```typescript
// src/items/schemas/item.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Item {
  @Prop({ required: true })
  name: string;
}

export const ItemSchema = SchemaFactory.createForClass(Item);
```

2. **Create Service**:
```typescript
// src/items/items.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item } from './schemas/item.schema';

@Injectable()
export class ItemsService {
  constructor(@InjectModel(Item.name) private model: Model<Item>) {}

  findAll() {
    return this.model.find();
  }

  create(dto: any) {
    return this.model.create(dto);
  }
}
```

3. **Create Controller**:
```typescript
// src/items/items.controller.ts
import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ItemsService } from './items.service';
import { JwtGuard } from '../auth/jwt.guard';

@UseGuards(JwtGuard)
@Controller('items')
export class ItemsController {
  constructor(private service: ItemsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }
}
```

4. **Register in Module**:
```typescript
// src/items/items.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Item, ItemSchema } from './schemas/item.schema';
import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Item.name, schema: ItemSchema }])
  ],
  controllers: [ItemsController],
  providers: [ItemsService],
})
export class ItemsModule {}
```

5. **Add to App Module**:
```typescript
// src/app.module.ts
import { ItemsModule } from './items/items.module';

@Module({
  imports: [
    // ... other imports
    ItemsModule,
  ],
})
export class AppModule {}
```

### Authentication

#### Protecting Routes

```typescript
import { UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';

@UseGuards(JwtGuard)
@Controller('protected')
export class ProtectedController {
  // All routes in this controller require JWT token
}
```

#### Getting Current User

```typescript
import { Request } from '@nestjs/common';

@Get('profile')
getProfile(@Request() req) {
  return req.user; // Contains { sub: userId, email: userEmail }
}
```

## API Documentation

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 201
{
  "ok": true,
  "id": "user_id"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: 200
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Organizations Endpoints

#### List Organizations
```
GET /orgs
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "org_id",
    "name": "Acme Corp",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

#### Create Organization
```
POST /orgs
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Organization"
}

Response: 201
{
  "_id": "org_id",
  "name": "New Organization",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Delete Organization
```
DELETE /orgs/:id
Authorization: Bearer <token>

Response: 200
{
  "_id": "org_id",
  "name": "Organization",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### Contacts Endpoints

#### List Contacts
```
GET /contacts?orgId=org_id
Authorization: Bearer <token>

Response: 200
[
  {
    "_id": "contact_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "orgId": "org_id",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

#### Create Contact
```
POST /contacts
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "orgId": "org_id"
}

Response: 201
{
  "_id": "contact_id",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "orgId": "org_id",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Update Contact
```
PUT /contacts/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com",
  "phone": "555-5678"
}

Response: 200
{
  "_id": "contact_id",
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com",
  "phone": "555-5678",
  "orgId": "org_id",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Delete Contact
```
DELETE /contacts/:id
Authorization: Bearer <token>

Response: 200
{
  "_id": "contact_id",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "orgId": "org_id",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

## Common Tasks

### Adding a New Field to Contact

1. **Update Schema**:
```typescript
// server/src/contacts/schemas/contact.schema.ts
@Prop({ trim: true })
department?: string;
```

2. **Update Frontend Type**:
```typescript
// client/src/api/contacts.ts
export interface ContactDTO {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;  // Add this
  orgId: string;
}
```

3. **Update Form Component**:
```typescript
// client/src/components/ContactForm.tsx
<TextField
  fullWidth
  label="Department"
  value={form.department}
  onChange={(e) => setForm({ ...form, department: e.target.value })}
/>
```

4. **Update Table Component**:
```typescript
// client/src/components/ContactTable.tsx
{ field: 'department', headerName: 'Department', flex: 1 },
```

### Adding Error Handling

**Frontend**:
```typescript
try {
  const { data } = await api.get('/endpoint');
  setData(data);
} catch (error: any) {
  const message = error.response?.data?.message || 'An error occurred';
  setError(message);
}
```

**Backend**:
```typescript
import { BadRequestException } from '@nestjs/common';

if (!email) {
  throw new BadRequestException('Email is required');
}
```

### Adding Validation

**Frontend** (React Hook Form):
```typescript
import { useForm } from 'react-hook-form';

const { register, handleSubmit, formState: { errors } } = useForm();

<input {...register('email', { required: 'Email is required' })} />
{errors.email && <span>{errors.email.message}</span>}
```

**Backend** (class-validator):
```typescript
import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateContactDto {
  @IsNotEmpty()
  firstName: string;

  @IsEmail()
  email: string;
}
```

## Troubleshooting

### Backend Issues

**Port 3000 already in use**
```bash
# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**MongoDB connection failed**
- Check connection string in `.env`
- Verify IP is whitelisted in MongoDB Atlas
- Ensure database user has correct permissions

**Module not found errors**
```bash
cd server
npm install
npm run build
```

### Frontend Issues

**Port 5173 already in use**
- Vite will automatically use next available port
- Or kill the process manually

**Blank page or 404**
- Check browser console for errors
- Verify backend is running on port 3000
- Clear browser cache

**API calls failing**
- Check CORS settings in backend
- Verify token is being sent in Authorization header
- Check browser Network tab for request/response

### General Issues

**npm install fails**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

**TypeScript errors**
```bash
# Rebuild TypeScript
npm run build

# Check for type errors
npx tsc --noEmit
```

## Next Steps

1. **Add Validation**: Implement class-validator on backend
2. **Add Search**: Add search functionality to contacts
3. **Add Filters**: Filter contacts by organization, name, etc.
4. **Add Export**: Export contacts to CSV
5. **Add Pagination**: Implement server-side pagination
6. **Add Sorting**: Add column sorting to data grid
7. **Add Roles**: Implement role-based access control
8. **Add Tests**: Add unit and integration tests
9. **Deploy**: Deploy to production (Vercel, Heroku, etc.)

## Resources

- [React Documentation](https://react.dev)
- [NestJS Documentation](https://docs.nestjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Material-UI](https://mui.com)
- [Vite](https://vitejs.dev)

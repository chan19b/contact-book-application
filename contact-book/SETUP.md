# Setup Guide

## Step-by-Step Installation

### Prerequisites Check

```bash
node --version  # Should be v16 or higher
npm --version   # Should be v7 or higher
```

### 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project
4. Create a cluster (free tier)
5. Create a database user with username and password
6. Get your connection string from "Connect" → "Connect your application"
7. Copy the connection string (it will look like: `mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true&w=majority`)

### 2. Backend Setup

```bash
# Navigate to server directory
cd contact-book/server

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB connection string
# MONGODB_URI=mongodb+srv://your_user:your_password@your_cluster.mongodb.net/contact_book?retryWrites=true&w=majority
# JWT_SECRET=your_secret_key_here
# CLIENT_ORIGIN=http://localhost:5173

# Install dependencies
npm install

# Start development server
npm run start:dev
```

You should see:
```
✓ Server running on http://localhost:3000
```

### 3. Frontend Setup

In a new terminal:

```bash
# Navigate to client directory
cd contact-book/client

# Install dependencies
npm install

# Start development server
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 4. Test the Application

1. Open http://localhost:5173 in your browser
2. Click "Need an account? Register"
3. Enter email: `test@example.com` and password: `password123`
4. Click "Create Account"
5. You'll be logged in automatically
6. Create an organization (e.g., "Acme Corp")
7. Add a contact with first name, last name, email, and phone
8. Test edit and delete functionality

## Troubleshooting

### Backend won't start

**Error: "Cannot find module '@nestjs/core'"**
```bash
cd server
npm install
```

**Error: "MONGODB_URI is not defined"**
- Check that `.env` file exists in the `server` directory
- Verify `MONGODB_URI` is set correctly
- Ensure MongoDB Atlas IP whitelist includes your IP (or 0.0.0.0/0 for testing)

**Error: "Port 3000 already in use"**
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

### Frontend won't start

**Error: "Cannot find module 'react'"**
```bash
cd client
npm install
```

**Error: "Port 5173 already in use"**
- Vite will automatically use the next available port
- Or kill the process: `lsof -i :5173 && kill -9 <PID>`

### API calls failing (CORS error)

**Error: "Access to XMLHttpRequest blocked by CORS policy"**
- Ensure backend is running on http://localhost:3000
- Check `CLIENT_ORIGIN` in `.env` matches frontend URL
- Verify CORS is enabled in `src/main.ts`

### Cannot connect to MongoDB

**Error: "MongoServerError: connect ECONNREFUSED"**
- Verify MongoDB Atlas cluster is running
- Check connection string in `.env`
- Add your IP to MongoDB Atlas Network Access:
  - Go to Security → Network Access
  - Click "Add IP Address"
  - Add `0.0.0.0/0` for development (not recommended for production)

## Running Both Servers

### Option 1: Two Terminal Windows

Terminal 1:
```bash
cd contact-book/server
npm run start:dev
```

Terminal 2:
```bash
cd contact-book/client
npm run dev
```

### Option 2: Using npm-run-all (optional)

Install globally:
```bash
npm install -g npm-run-all
```

From root directory:
```bash
npm-run-all --parallel "npm:server" "npm:client"
```

## Production Build

### Backend

```bash
cd server
npm run build
npm run start:prod
```

### Frontend

```bash
cd client
npm run build
# Output in dist/ directory
```

## Environment Variables Reference

### Server (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key_here` |
| `CLIENT_ORIGIN` | Frontend URL for CORS | `http://localhost:5173` |

### Frontend

Frontend uses environment variables from `.env` file (optional):

```
VITE_API_URL=http://localhost:3000
```

## Next Steps

1. Explore the codebase structure
2. Read through the API documentation
3. Customize styling with Tailwind CSS
4. Add more features (search, filters, etc.)
5. Deploy to production

## Support

For issues or questions:
1. Check the README.md
2. Review error messages carefully
3. Check MongoDB Atlas connection settings
4. Verify all ports are available
5. Ensure Node.js version is compatible

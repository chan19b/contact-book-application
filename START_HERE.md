# 🚀 Contact Book - START HERE

Welcome! This guide will get you up and running in **5 minutes**.

## What is This?

A complete, production-ready **Contact Book application** with:
- ✅ React + Vite frontend
- ✅ NestJS + MongoDB backend
- ✅ Full CRUD operations
- ✅ User authentication
- ✅ Professional UI with Material-UI & Tailwind

## Quick Start (Choose One)

### Option 1: Automatic (Recommended) ⚡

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

### Option 2: Manual Setup

**Step 1: Backend**
```bash
cd contact-book/server
cp .env.example .env
# Edit .env and add your MongoDB connection string
npm install
npm run start:dev
```

**Step 2: Frontend** (in new terminal)
```bash
cd contact-book/client
npm install
npm run dev
```

### Step 3: Open Browser
```
http://localhost:5173
```

## Demo Credentials

```
Email: demo@example.com
Password: password
```

## What You Can Do

1. **Register/Login** - Create account or use demo credentials
2. **Manage Organizations** - Create, list, delete organizations
3. **Manage Contacts** - Add, edit, delete contacts with email/phone
4. **Filter** - View contacts by organization
5. **Email** - Click email icon to send emails

## Documentation

| Document | Read When |
|----------|-----------|
| **README.md** | Want project overview |
| **SETUP.md** | Having installation issues |
| **ARCHITECTURE.md** | Want to understand system design |
| **GUIDE.md** | Want to develop features |
| **PROJECT_STRUCTURE.md** | Want to understand code organization |
| **QUICK_REFERENCE.md** | Need quick command reference |
| **COMPLETION_REPORT.md** | Want detailed completion info |

## Project Structure

```
contact-book/
├── server/          # NestJS backend (port 3000)
├── client/          # React frontend (port 5173)
└── docs/            # Documentation
```

## Prerequisites

- **Node.js** v16+ ([Download](https://nodejs.org))
- **MongoDB Atlas** account ([Free](https://www.mongodb.com/cloud/atlas))
- **VS Code** (optional, [Download](https://code.visualstudio.com))

## Troubleshooting

### Port Already in Use?
```bash
# macOS/Linux
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Failed?
1. Check `.env` has correct `MONGODB_URI`
2. Add your IP to MongoDB Atlas Network Access
3. Verify database user credentials

### Dependencies Won't Install?
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. ✅ Get it running (see Quick Start above)
2. 📖 Read `README.md` for overview
3. 🏗️ Read `ARCHITECTURE.md` to understand design
4. 💻 Read `GUIDE.md` to start developing
5. 🚀 Deploy to production

## Key Features

### Frontend
- React 18 with Vite
- Material-UI components
- Tailwind CSS styling
- Responsive design
- Form validation
- Error handling

### Backend
- NestJS framework
- MongoDB database
- JWT authentication
- bcrypt password hashing
- RESTful API
- Route protection

## API Endpoints

```
POST   /auth/register      - Register user
POST   /auth/login         - Login user
GET    /orgs               - List organizations
POST   /orgs               - Create organization
DELETE /orgs/:id           - Delete organization
GET    /contacts           - List contacts
POST   /contacts           - Create contact
PUT    /contacts/:id       - Update contact
DELETE /contacts/:id       - Delete contact
```

## Common Commands

### Backend
```bash
cd server
npm run start:dev    # Start development server
npm run build        # Build for production
npm run lint         # Check code quality
```

### Frontend
```bash
cd client
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Check code quality
```

## File Structure

```
contact-book/
├── README.md                 # Project overview
├── SETUP.md                  # Installation guide
├── ARCHITECTURE.md           # System design
├── GUIDE.md                  # Developer guide
├── PROJECT_STRUCTURE.md      # Code organization
├── QUICK_REFERENCE.md        # Quick commands
├── COMPLETION_REPORT.md      # Completion details
├── .gitignore
├── start.sh                  # Quick start (macOS/Linux)
├── start.bat                 # Quick start (Windows)
│
├── server/
│   ├── src/
│   │   ├── auth/            # Authentication
│   │   ├── orgs/            # Organizations
│   │   ├── contacts/        # Contacts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── client/
    ├── src/
    │   ├─�� api/             # API client
    │   ├── pages/           # Pages
    │   ├── components/      # Components
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── postcss.config.js
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TypeScript, Tailwind, MUI |
| Backend | NestJS, TypeScript, MongoDB, Mongoose |
| Auth | JWT, bcrypt |
| HTTP | Axios |

## Environment Setup

### Backend (.env)
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
CLIENT_ORIGIN=http://localhost:5173
```

## Performance

- ⚡ Fast development with Vite
- 🚀 Optimized production builds
- 📊 DataGrid pagination
- 🔍 Efficient database queries
- 💾 Token caching

## Security

- 🔐 JWT authentication
- 🔒 Password hashing (bcrypt)
- 🛡️ Route protection
- 🌐 CORS configuration
- 📝 Input validation

## Support

- 📚 Read documentation files
- 🔍 Check QUICK_REFERENCE.md
- 🐛 See SETUP.md troubleshooting
- 💡 Review GUIDE.md examples

## What's Next?

### Immediate
1. Get it running
2. Test all features
3. Explore the code

### Short Term
1. Add validation
2. Add search
3. Add filters

### Medium Term
1. Add tests
2. Add more features
3. Optimize performance

### Long Term
1. Deploy to production
2. Add monitoring
3. Scale infrastructure

## Deployment

### Backend
- Heroku, AWS, Google Cloud, Azure, DigitalOcean

### Frontend
- Vercel, Netlify, AWS S3, GitHub Pages, Firebase

See `GUIDE.md` for deployment instructions.

## Learning Resources

- [React Docs](https://react.dev)
- [NestJS Docs](https://docs.nestjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Material-UI](https://mui.com)

## Questions?

1. Check the relevant documentation file
2. Search for your issue in SETUP.md
3. Review code examples in GUIDE.md
4. Check QUICK_REFERENCE.md for commands

## Ready?

```bash
cd contact-book
# macOS/Linux
./start.sh

# Windows
start.bat
```

Then open http://localhost:5173 and start using the app!

---

**Happy coding! 🎉**

For detailed information, see the documentation files in the `contact-book/` directory.

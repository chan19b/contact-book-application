# Quick Reference Card

## 🚀 Getting Started (30 seconds)

```bash
cd contact-book

# macOS/Linux
chmod +x start.sh && ./start.sh

# Windows
start.bat
```

Then open http://localhost:5173

## 📋 Common Commands

### Backend

```bash
cd server

# Install dependencies
npm install

# Start development server (with hot reload)
npm run start:dev

# Build for production
npm run build

# Run production build
npm run start:prod

# Lint code
npm run lint
```

### Frontend

```bash
cd client

# Install dependencies
npm install

# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔑 Demo Credentials

```
Email: demo@example.com
Password: password
```

## 📁 Key Files to Edit

### Adding a New Contact Field

1. **Backend Schema** → `server/src/contacts/schemas/contact.schema.ts`
2. **Frontend Type** → `client/src/api/contacts.ts`
3. **Frontend Form** → `client/src/components/ContactForm.tsx`
4. **Frontend Table** → `client/src/components/ContactTable.tsx`

### Changing API Endpoints

- Backend: `server/src/*/[module].controller.ts`
- Frontend: `client/src/api/*.ts`

### Styling Changes

- Tailwind: Use `className` in components
- Material-UI: Use `sx` prop or `className`
- Global: Edit `client/src/index.css`

## 🔌 API Endpoints

### Auth
```
POST /auth/register
POST /auth/login
```

### Organizations
```
GET /orgs
POST /orgs
DELETE /orgs/:id
```

### Contacts
```
GET /contacts?orgId=:id
POST /contacts
PUT /contacts/:id
DELETE /contacts/:id
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# macOS/Linux - Kill process on port
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows - Kill process on port
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Failed

1. Check `.env` file has correct `MONGODB_URI`
2. Add your IP to MongoDB Atlas Network Access
3. Verify database user credentials

### CORS Error

- Ensure backend is running on `http://localhost:3000`
- Check `CLIENT_ORIGIN` in `server/.env`

### Dependencies Not Installing

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Documentation

| File | Purpose |
|------|---------|
| `README.md` | Overview and features |
| `SETUP.md` | Installation guide |
| `ARCHITECTURE.md` | System design |
| `GUIDE.md` | Developer guide |
| `PROJECT_STRUCTURE.md` | Directory structure |
| `QUICK_REFERENCE.md` | This file |

## 🏗️ Project Structure

```
contact-book/
├── server/          # NestJS backend
├── client/          # React frontend
├── README.md
├── SETUP.md
├── ARCHITECTURE.md
├── GUIDE.md
├── PROJECT_STRUCTURE.md
├── QUICK_REFERENCE.md
├── start.sh
└── start.bat
```

## 🔐 Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
CLIENT_ORIGIN=http://localhost:5173
```

## 📦 Tech Stack

### Backend
- NestJS 10
- MongoDB + Mongoose
- JWT + bcrypt
- TypeScript 5

### Frontend
- React 18
- Vite 4
- Tailwind CSS 3
- Material-UI 5
- Axios
- TypeScript 5

## 🎯 Common Tasks

### Add New Endpoint

1. Create service method in `src/[module]/[module].service.ts`
2. Add controller method in `src/[module]/[module].controller.ts`
3. Create API function in `client/src/api/[module].ts`
4. Use in component

### Add New Component

1. Create file in `client/src/components/[Component].tsx`
2. Import and use in parent component
3. Pass props and callbacks

### Add New Page

1. Create file in `client/src/pages/[Page].tsx`
2. Import in `App.tsx`
3. Add routing logic

### Debug Backend

```bash
# Add console.log in service/controller
console.log('Debug info:', data);

# Check logs in terminal running npm run start:dev
```

### Debug Frontend

```bash
# Open browser DevTools (F12)
# Check Console tab for errors
# Check Network tab for API calls
# Use React DevTools extension
```

## 🚢 Deployment

### Backend (Heroku Example)

```bash
cd server
heroku create your-app-name
git push heroku main
heroku config:set MONGODB_URI=your_uri
heroku config:set JWT_SECRET=your_secret
```

### Frontend (Vercel Example)

```bash
cd client
npm install -g vercel
vercel
# Follow prompts
```

## 📞 Support Resources

- [React Docs](https://react.dev)
- [NestJS Docs](https://docs.nestjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind Docs](https://tailwindcss.com)
- [Material-UI Docs](https://mui.com)

## ✅ Pre-Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Set strong `JWT_SECRET`
- [ ] Enable HTTPS
- [ ] Add CORS whitelist
- [ ] Test all CRUD operations
- [ ] Check error handling
- [ ] Verify authentication
- [ ] Test on mobile devices
- [ ] Run production build
- [ ] Check performance

## 🔄 Git Workflow

```bash
# Clone repository
git clone <repo-url>
cd contact-book

# Create feature branch
git checkout -b feature/your-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/your-feature

# Create pull request
# After review, merge to main
```

## 📊 Performance Tips

### Frontend
- Use React.memo for expensive components
- Implement lazy loading
- Optimize images
- Use production build

### Backend
- Add database indexes
- Use lean queries for read-only
- Implement caching
- Use pagination

## 🔒 Security Checklist

- [ ] Never commit `.env` files
- [ ] Use strong passwords
- [ ] Enable HTTPS in production
- [ ] Validate all inputs
- [ ] Sanitize outputs
- [ ] Use CORS properly
- [ ] Implement rate limiting
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Implement proper error handling

## 📈 Monitoring

### Backend
- Check server logs
- Monitor database performance
- Track API response times
- Monitor error rates

### Frontend
- Check browser console
- Monitor network requests
- Track user interactions
- Monitor performance metrics

## 🎓 Learning Path

1. Read `README.md` - Understand the project
2. Follow `SETUP.md` - Get it running
3. Review `ARCHITECTURE.md` - Understand design
4. Read `GUIDE.md` - Learn development
5. Explore `PROJECT_STRUCTURE.md` - Know the codebase
6. Start coding!

## 💡 Tips & Tricks

### Faster Development
- Use VS Code extensions (ESLint, Prettier, Tailwind)
- Enable auto-save
- Use keyboard shortcuts
- Keep DevTools open

### Better Debugging
- Use console.log strategically
- Use browser DevTools
- Use VS Code debugger
- Check network requests

### Code Quality
- Run linter regularly
- Follow naming conventions
- Write comments for complex logic
- Keep functions small and focused

## 🆘 Emergency Commands

```bash
# Kill all Node processes
killall node

# Clear npm cache
npm cache clean --force

# Reinstall everything
rm -rf node_modules package-lock.json
npm install

# Reset database (MongoDB Atlas)
# Go to MongoDB Atlas → Collections → Delete all documents

# Hard reset git
git reset --hard HEAD
```

## 📝 Notes

- Backend runs on port 3000
- Frontend runs on port 5173
- MongoDB Atlas free tier has 512MB storage
- JWT tokens expire after 24 hours
- Passwords are hashed with bcrypt (10 rounds)
- All timestamps are in UTC

---

**Last Updated**: 2024
**Version**: 1.0.0

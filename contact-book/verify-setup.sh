#!/bin/bash

# Contact Book - Setup Verification Script

echo ""
echo "🔍 Contact Book - Setup Verification"
echo "===================================="
echo ""

# Check Node.js
echo "Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js v16 or higher"
    exit 1
fi

# Check npm
echo "Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm: $NPM_VERSION"
else
    echo "❌ npm not found"
    exit 1
fi

# Check backend dependencies
echo ""
echo "Checking backend dependencies..."
if [ -d "server/node_modules" ]; then
    BACKEND_PACKAGES=$(ls server/node_modules | wc -l)
    echo "✅ Backend dependencies installed ($BACKEND_PACKAGES packages)"
else
    echo "❌ Backend dependencies not installed"
    echo "   Run: cd server && npm install"
    exit 1
fi

# Check frontend dependencies
echo "Checking frontend dependencies..."
if [ -d "client/node_modules" ]; then
    FRONTEND_PACKAGES=$(ls client/node_modules | wc -l)
    echo "✅ Frontend dependencies installed ($FRONTEND_PACKAGES packages)"
else
    echo "❌ Frontend dependencies not installed"
    echo "   Run: cd client && npm install"
    exit 1
fi

# Check backend files
echo ""
echo "Checking backend files..."
BACKEND_FILES=0
[ -f "server/src/main.ts" ] && ((BACKEND_FILES++))
[ -f "server/src/app.module.ts" ] && ((BACKEND_FILES++))
[ -f "server/src/auth/auth.service.ts" ] && ((BACKEND_FILES++))
[ -f "server/src/orgs/orgs.service.ts" ] && ((BACKEND_FILES++))
[ -f "server/src/contacts/contacts.service.ts" ] && ((BACKEND_FILES++))

if [ $BACKEND_FILES -eq 5 ]; then
    echo "✅ Backend source files present (5/5)"
else
    echo "⚠️  Backend source files: $BACKEND_FILES/5"
fi

# Check frontend files
echo "Checking frontend files..."
FRONTEND_FILES=0
[ -f "client/src/main.tsx" ] && ((FRONTEND_FILES++))
[ -f "client/src/App.tsx" ] && ((FRONTEND_FILES++))
[ -f "client/src/pages/LoginPage.tsx" ] && ((FRONTEND_FILES++))
[ -f "client/src/components/OrgList.tsx" ] && ((FRONTEND_FILES++))
[ -f "client/src/components/ContactTable.tsx" ] && ((FRONTEND_FILES++))

if [ $FRONTEND_FILES -eq 5 ]; then
    echo "✅ Frontend source files present (5/5)"
else
    echo "⚠️  Frontend source files: $FRONTEND_FILES/5"
fi

# Check configuration files
echo ""
echo "Checking configuration files..."
CONFIG_FILES=0
[ -f "server/.env" ] && ((CONFIG_FILES++))
[ -f "server/package.json" ] && ((CONFIG_FILES++))
[ -f "client/package.json" ] && ((CONFIG_FILES++))
[ -f "client/vite.config.ts" ] && ((CONFIG_FILES++))
[ -f "client/tailwind.config.js" ] && ((CONFIG_FILES++))

if [ $CONFIG_FILES -eq 5 ]; then
    echo "✅ Configuration files present (5/5)"
else
    echo "⚠️  Configuration files: $CONFIG_FILES/5"
fi

# Check .env configuration
echo ""
echo "Checking environment configuration..."
if [ -f "server/.env" ]; then
    if grep -q "MONGODB_URI" server/.env; then
        echo "✅ MONGODB_URI configured"
    else
        echo "❌ MONGODB_URI not found in .env"
    fi
    
    if grep -q "JWT_SECRET" server/.env; then
        echo "✅ JWT_SECRET configured"
    else
        echo "❌ JWT_SECRET not found in .env"
    fi
    
    if grep -q "CLIENT_ORIGIN" server/.env; then
        echo "✅ CLIENT_ORIGIN configured"
    else
        echo "❌ CLIENT_ORIGIN not found in .env"
    fi
else
    echo "❌ server/.env not found"
fi

# Summary
echo ""
echo "===================================="
echo "✅ Setup Verification Complete"
echo "===================================="
echo ""
echo "Next steps:"
echo "1. Configure MongoDB Atlas (see MONGODB_SETUP.md)"
echo "2. Update server/.env with your MongoDB connection string"
echo "3. Run: ./start.sh (macOS/Linux) or start.bat (Windows)"
echo "4. Open: http://localhost:5173"
echo ""

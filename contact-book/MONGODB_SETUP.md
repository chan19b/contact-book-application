# MongoDB Atlas Setup Guide

## Step-by-Step Instructions

### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" or "Sign Up"
3. Create an account with email and password
4. Verify your email

### 2. Create a Project

1. After login, click "Create a Project"
2. Name it "contact-book"
3. Click "Create Project"

### 3. Create a Cluster

1. Click "Create a Deployment"
2. Choose "M0 Free" (free tier)
3. Select your preferred cloud provider (AWS, Google Cloud, or Azure)
4. Select a region close to you
5. Click "Create Deployment"
6. Wait for cluster to be created (2-3 minutes)

### 4. Create Database User

1. In the left sidebar, click "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter username: `contactbook`
5. Enter password: `ContactBook123!` (or your own secure password)
6. Click "Add User"

### 5. Configure Network Access

1. In the left sidebar, click "Network Access"
2. Click "Add IP Address"
3. Choose "Allow access from anywhere" (for development)
   - This adds `0.0.0.0/0` to the whitelist
4. Click "Confirm"

**Note**: For production, add only your specific IP address.

### 6. Get Connection String

1. Go back to "Databases" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Drivers"
4. Select "Node.js" and version "4.x or later"
5. Copy the connection string

The connection string will look like:
```
mongodb+srv://contactbook:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### 7. Update .env File

1. Open `server/.env`
2. Replace `<password>` with your actual password
3. Replace `<cluster>` with your cluster name if needed
4. The final URL should look like:
```
mongodb+srv://contactbook:ContactBook123!@cluster0.xxxxx.mongodb.net/contact_book?retryWrites=true&w=majority
```

## Connection String Format

```
mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
```

| Part | Description |
|------|-------------|
| `username` | Database user (e.g., contactbook) |
| `password` | Database user password |
| `cluster` | Your cluster name (e.g., cluster0.xxxxx) |
| `database` | Database name (e.g., contact_book) |

## Testing Connection

After setting up, you can test the connection:

```bash
cd server
npm run start:dev
```

If successful, you should see:
```
✓ Server running on http://localhost:3000
```

If there's a connection error, check:
1. Username and password are correct
2. IP address is whitelisted
3. Connection string is properly formatted
4. Database user has proper permissions

## Troubleshooting

### "Authentication failed"
- Check username and password in connection string
- Verify database user exists in "Database Access"
- Ensure password doesn't have special characters that need URL encoding

### "IP address not whitelisted"
- Go to "Network Access"
- Add your IP address or use `0.0.0.0/0` for development

### "Connection timeout"
- Check internet connection
- Verify cluster is running
- Try adding `?retryWrites=true&w=majority` to connection string

### "Database not found"
- The database will be created automatically on first write
- No need to create it manually

## Security Notes

### Development
- Use `0.0.0.0/0` for IP whitelist (allows any IP)
- Use simple passwords for testing
- Store credentials in `.env` file (never commit)

### Production
- Add only your specific IP address
- Use strong, complex passwords
- Enable IP whitelist
- Use VPC peering if available
- Enable encryption at rest
- Enable audit logging

## Example .env File

```
MONGODB_URI=mongodb+srv://contactbook:ContactBook123!@cluster0.abc123.mongodb.net/contact_book?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CLIENT_ORIGIN=http://localhost:5173
```

## Next Steps

1. Complete the setup above
2. Update `server/.env` with your connection string
3. Run `npm run start:dev` in the server directory
4. Run `npm run dev` in the client directory
5. Open http://localhost:5173 in your browser

## Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [MongoDB Connection String](https://docs.mongodb.com/manual/reference/connection-string/)
- [MongoDB Security Best Practices](https://docs.mongodb.com/manual/security/)

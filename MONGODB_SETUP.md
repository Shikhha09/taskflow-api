# MongoDB Atlas Setup Guide

## Step-by-Step Instructions

### 1. Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Verify your email address

### 2. Create a Free Cluster

1. Click **"Build a Database"**
2. Select **"FREE"** tier (M0 Sandbox)
3. Choose a cloud provider (AWS, Google Cloud, or Azure)
4. Select a region closest to you
5. Click **"Create"** (cluster name is optional)

### 3. Create Database User

1. Go to **"Database Access"** in the left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication method
4. Enter a username (e.g., `taskflow_user`)
5. Click **"Autogenerate Secure Password"** or create your own
6. **IMPORTANT:** Save the password - you'll need it for the connection string!
7. Select **"Atlas Admin"** for database user privileges
8. Click **"Add User"**

### 4. Whitelist IP Address

1. Go to **"Network Access"** in the left sidebar
2. Click **"Add IP Address"**
3. Click **"Add Current IP Address"** (recommended for development)
   - OR click **"Allow Access from Anywhere"** (0.0.0.0/0) for testing (less secure)
4. Click **"Confirm"**

### 5. Get Connection String

1. Go back to **"Database"** (Clusters) in the left sidebar
2. Click **"Connect"** on your cluster
3. Select **"Connect your application"**
4. Choose **"Node.js"** as the driver and **"4.1 or later"** as the version
5. Copy the connection string - it will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Configure Your Application

1. Open the `.env` file in the `taskflow-api` directory
2. Replace the connection string:
   ```env
   MONGODB_URI=mongodb+srv://taskflow_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/taskflow?retryWrites=true&w=majority
   ```
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password (URL encode special characters)
   - Add `/taskflow` before the `?` to specify the database name
   
3. Save the file

### 7. Test Connection

1. Start your server:
   ```bash
   npm start
   ```

2. You should see:
   ```
   ✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
   📊 Database: taskflow
   🚀 TaskFlow API running on port 5000
   ```

## Connection String Format

```
mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
```

### Example:
```
mongodb+srv://taskflow_user:MyP@ssw0rd123@cluster0.abc123.mongodb.net/taskflow?retryWrites=true&w=majority
```

## Troubleshooting

### "Authentication failed"
- Check your username and password
- Make sure password is URL-encoded (replace special characters)
- Verify the user exists in Database Access

### "IP not whitelisted"
- Go to Network Access and add your current IP address
- Wait a few minutes for changes to propagate

### "Connection timeout"
- Check your internet connection
- Verify the cluster is running (check Atlas dashboard)
- Ensure firewall isn't blocking MongoDB ports

### Password with Special Characters
If your password contains special characters, URL encode them:
- `@` becomes `%40`
- `#` becomes `%23`
- `$` becomes `%24`
- `%` becomes `%25`
- etc.

## Security Best Practices

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Use strong passwords** - Mix of uppercase, lowercase, numbers, and symbols
3. **Limit IP whitelist** - Only allow necessary IP addresses
4. **Use read-only users** - For production, create separate read-only users if needed
5. **Rotate passwords** - Change database passwords regularly

## Free Tier Limitations

MongoDB Atlas free tier (M0) includes:
- 512 MB storage
- Shared RAM and vCPU
- No backup retention
- Sufficient for development and small projects

## Next Steps

Once connected, your tasks will be stored permanently in MongoDB Atlas. The data persists even after server restarts!


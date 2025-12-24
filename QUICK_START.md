# Quick Start Guide - TaskFlow API

## PowerShell Execution Policy Issue

If you see an error about scripts being disabled, use one of these solutions:

### Solution 1: Change Execution Policy (Recommended)

Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then try running npm commands again.

### Solution 2: Use Command Prompt (CMD) Instead

1. Open **Command Prompt** (cmd.exe) instead of PowerShell
2. Navigate to the project:
   ```
   cd "D:\Users\Shivam Gupta\OneDrive\Desktop\shikha\soft nexis\taskflow-api"
   ```
3. Run commands:
   ```
   npm install
   npm start
   ```

### Solution 3: Bypass for Current Session

In PowerShell, run this command first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

Then run npm commands:
```powershell
npm install
npm start
```

### Solution 4: Use npx Directly

Instead of npm commands, you can use:
```powershell
npx express
```

## Quick Start Commands

### After fixing execution policy:

```powershell
# Navigate to project
cd "D:\Users\Shivam Gupta\OneDrive\Desktop\shikha\soft nexis\taskflow-api"

# Install dependencies (first time only)
npm install

# Start the server
npm start
```

### Or use Command Prompt (cmd):

```cmd
cd "D:\Users\Shivam Gupta\OneDrive\Desktop\shikha\soft nexis\taskflow-api"
npm install
npm start
```

## Server Information

Once started, the API will be available at:
- **Health Check:** http://localhost:5000/health
- **API Endpoint:** http://localhost:5000/api/tasks

## Testing

1. Open Postman
2. Import collection: `tests/TaskFlow_API.postman_collection.json`
3. Run the tests

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, edit `.env` file and change PORT:
```
PORT=5001
```

### Dependencies Not Installing
Make sure you're in the correct directory and try:
```powershell
npm cache clean --force
npm install
```


# Trigger.dev Setup Guide

## 📦 Installation Complete

Trigger.dev v3 has been installed and configured in your Next.js App Router project.

## 🔧 Configuration Files Created

1. **trigger.config.ts** - Trigger.dev project configuration
2. **instrumentation.ts** - Next.js instrumentation hook for Trigger.dev
3. **trigger/test-task.ts** - Dummy test task
4. **app/api/trigger-test/route.ts** - API endpoint to trigger the test task
5. **.env.local** - Environment variables (updated)

## 🚀 Setup Steps

### 1. Get Trigger.dev API Credentials

1. Go to [https://cloud.trigger.dev](https://cloud.trigger.dev)
2. Sign up or log in
3. Create a new project
4. Copy your **Project ID** and **Secret Key**

### 2. Update Environment Variables

Open `.env.local` and replace the placeholder values:

```env
TRIGGER_SECRET_KEY=tr_dev_YOUR_ACTUAL_SECRET_KEY
TRIGGER_PROJECT_ID=proj_YOUR_ACTUAL_PROJECT_ID
```

### 3. Run the Trigger.dev Dev Server

In a **separate terminal**, run:

```bash
npm run trigger:dev
```

Or directly:

```bash
npx trigger.dev@latest dev
```

This will:
- Connect to your Trigger.dev project
- Watch for task changes
- Enable local task execution
- Provide a local dashboard URL

### 4. Start Your Next.js App

In your main terminal:

```bash
npm run dev
```

## 🧪 Testing the Dummy Task

### Option 1: Using the Test Script (Easiest!)

```bash
node test-trigger.js "Your custom message here"
```

### Option 2: Using curl

```bash
curl -X POST http://localhost:3000/api/trigger-test \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello from Trigger.dev!"}'
```

### Option 2: Using Postman/Thunder Client

- **Method:** POST
- **URL:** http://localhost:3000/api/trigger-test
- **Body (JSON):**
  ```json
  {
    "message": "Hello from Trigger.dev!"
  }
  ```

### Option 3: Using Browser Console

Open your app in browser and run in console:

```javascript
fetch('/api/trigger-test', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Test from browser!' })
})
  .then(r => r.json())
  .then(console.log);
```

## 📊 Monitoring Task Execution

### Local Dashboard
When you run `npx trigger.dev@latest dev`, you'll get a URL like:
```
http://localhost:3040
```

Visit this URL to see:
- Active tasks
- Task runs
- Execution logs
- Run history

### Cloud Dashboard
Visit [https://cloud.trigger.dev](https://cloud.trigger.dev) to see:
- All task runs (even from dev)
- Detailed execution logs
- Performance metrics

## 📁 Project Structure

```
workflow-builder/
├── trigger/
│   └── test-task.ts          # Dummy task definition
├── app/
│   └── api/
│       └── trigger-test/
│           └── route.ts       # API route to trigger task
├── trigger.config.ts          # Trigger.dev configuration
├── instrumentation.ts         # Next.js instrumentation
└── .env.local                # Environment variables
```

## 🔍 What the Test Task Does

The `test-task` in `trigger/test-task.ts`:
1. Accepts a `message` string as input
2. Logs the message to console
3. Waits for 1 second (simulating work)
4. Returns a success response with timestamp

## ✅ Expected Output

When you trigger the task, you should see:

**Terminal running `trigger.dev dev`:**
```
🚀 Test task started with message: Hello from Trigger.dev!
✅ Test task completed
```

**API Response:**
```json
{
  "success": true,
  "taskId": "run_abc123xyz",
  "message": "Task triggered successfully"
}
```

## 🐛 Troubleshooting

### Task not executing?
- Ensure `npx trigger.dev@latest dev` is running
- Check environment variables are set correctly
- Verify you're logged in to Trigger.dev CLI

### Connection errors?
- Check your internet connection
- Verify TRIGGER_SECRET_KEY and TRIGGER_PROJECT_ID are correct
- Make sure you're using v3 (not v2)

### Task not appearing in dashboard?
- Wait a few seconds for sync
- Refresh the dashboard
- Check the dev server logs for errors

## 📚 Next Steps

Once the test task works:
1. ✅ Verify task appears in Trigger.dev dashboard
2. ✅ Confirm task executes successfully
3. ✅ Check logs in both terminal and dashboard
4. Ready to integrate with actual workflow execution!

## 🔗 Useful Links

- [Trigger.dev v3 Documentation](https://trigger.dev/docs)
- [Next.js Integration Guide](https://trigger.dev/docs/frameworks/nextjs)
- [Trigger.dev Dashboard](https://cloud.trigger.dev)

---

**Note:** The existing UI and workflow execution logic remain unchanged. This is setup only.

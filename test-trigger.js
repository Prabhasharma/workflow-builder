#!/usr/bin/env node

/**
 * Quick test script for Trigger.dev task
 * Usage: node test-trigger.js "Your message here"
 */

const message = process.argv[2] || "Hello from test script!";

fetch('http://localhost:3000/api/trigger-test', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ message }),
})
  .then(response => response.json())
  .then(data => {
    console.log('\n✅ Task triggered successfully!');
    console.log('📊 Response:', data);
    console.log('\n💡 Check your Trigger.dev dashboard to see the task execution.\n');
  })
  .catch(error => {
    console.error('\n❌ Error triggering task:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. Next.js dev server is running (npm run dev)');
    console.log('   2. Trigger.dev dev server is running (npm run trigger:dev)\n');
  });

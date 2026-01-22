import { NextRequest, NextResponse } from 'next/server';

function makeId() {
  return `mock-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nodes, edges, workflowRunId } = body;

    const runId = workflowRunId || makeId();
    const startedAt = new Date().toISOString();

    // Simulate execution delay (800-1200ms)
    const delay = 800 + Math.floor(Math.random() * 400);
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Simulate success most of the time, occasional error
    const isSuccess = Math.random() < 0.9;
    const status = isSuccess ? 'completed' : 'error';
    const finishedAt = new Date().toISOString();

    return NextResponse.json({ runId, status, startedAt, finishedAt });
  } catch (err) {
    console.error('Mock workflow run failed:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

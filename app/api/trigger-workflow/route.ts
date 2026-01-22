import { NextRequest, NextResponse } from 'next/server';

// Deprecated route — use /api/workflows/run for mock execution
export async function POST(_: NextRequest) {
  return NextResponse.json({ error: 'Deprecated. Use /api/workflows/run' }, { status: 410 });
}

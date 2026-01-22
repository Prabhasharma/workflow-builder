import { NextRequest, NextResponse } from "next/server";

// Not implemented in mock mode. TODO: Wire to Trigger.dev task in production.
export async function POST(request: NextRequest) {
  try {
    await request.json();
    return NextResponse.json({ success: false, error: 'Not implemented in mock mode. Use /api/workflows/run' }, { status: 501 });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}

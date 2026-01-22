import { NextRequest, NextResponse } from "next/server";

// Deprecated test endpoint — Trigger.dev is not used in mock mode.
export async function POST(request: NextRequest) {
  try {
    await request.json();
    return NextResponse.json({ success: false, error: 'Not implemented in mock mode.' }, { status: 501 });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Test endpoint (mock mode) available' });
}

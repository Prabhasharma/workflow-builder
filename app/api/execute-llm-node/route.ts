import { NextRequest, NextResponse } from "next/server";

// This route is intentionally not implemented in mock mode.
// TODO: Implement real execution or forward to Trigger.dev in the future.
export async function POST(request: NextRequest) {
  try {
    await request.json();
    return NextResponse.json({ success: false, error: 'Not implemented in mock mode. Use /api/workflows/run' }, { status: 501 });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}

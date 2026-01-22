




export const dynamic = "force-dynamic";
export const runtime = "nodejs";
import { NextRequest, NextResponse } from 'next/server';
import { getPrisma } from '@/lib/prisma';

export async function PATCH(request: NextRequest, context: any) {
  try {
    const body = await request.json();
    const id = context.params?.id;

    const data: any = {};
    if (body.status) data.status = body.status;
    if (body.finishedAt !== undefined) data.finishedAt = new Date(body.finishedAt);
    if (body.output !== undefined) data.output = body.output;

    const prisma = getPrisma();
    const updated = await prisma.nodeRun.update({ where: { id }, data });

    return NextResponse.json({ ok: true, updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

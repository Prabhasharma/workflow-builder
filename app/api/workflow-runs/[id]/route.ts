import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(request: NextRequest, context: any) {
  try {
    const body = await request.json();
    const id = context.params?.id;

    const data: any = {};
    if (body.status) data.status = body.status;
    if (body.finishedAt !== undefined) data.finishedAt = new Date(body.finishedAt);

    const updated = await prisma.workflowRun.update({ where: { id }, data });

    return NextResponse.json({ ok: true, updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

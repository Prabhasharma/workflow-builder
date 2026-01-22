



export const dynamic = "force-dynamic";
export const runtime = "nodejs";
import { NextRequest, NextResponse } from 'next/server';
import { getPrisma } from '@/lib/prisma';

export async function POST(request: NextRequest, context: any) {
  try {
    const body = await request.json();
    const workflowRunId = context.params?.id;
    const { nodeId, nodeType } = body;
    const prisma = getPrisma();
    const nodeRun = await prisma.nodeRun.create({
      data: {
        workflowRunId,
        nodeId,
        nodeType,
        status: 'running',
      }
    });

    return NextResponse.json({ id: nodeRun.id, startedAt: nodeRun.startedAt });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

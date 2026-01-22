






export const dynamic = "force-dynamic";
export const runtime = "nodejs";
import { NextRequest, NextResponse } from 'next/server';
import { getPrisma } from '@/lib/prisma';

export async function GET() {
  const prisma = getPrisma();
  // Return recent workflow runs
  const runs = await prisma.workflowRun.findMany({
    orderBy: { startedAt: 'desc' },
    include: { nodeRuns: true },
    take: 50,
  });

  const mapped = runs.map((r: any) => ({
    runId: r.id,
    timestamp: r.startedAt,
    status: r.status,
    duration: r.finishedAt ? (r.finishedAt.getTime() - r.startedAt.getTime()) : undefined,
  }));

  return NextResponse.json(mapped);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const workflowName = body.workflowName ?? 'Unnamed Workflow';
    const prisma = getPrisma();
    const run = await prisma.workflowRun.create({
      data: {
        workflowName,
        status: 'running',
      }
    });

    return NextResponse.json({ id: run.id, startedAt: run.startedAt });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

import { task, tasks } from '@trigger.dev/sdk/v3';
import { getPrisma } from '@/lib/prisma';

type NodeLike = any;

export const workflowExecutionTask = task({
  id: 'workflow-execution-task',
  run: async (payload: { nodes: NodeLike[]; edges: any[]; workflowRunId?: string }) => {
    console.log('🚀 workflow-execution-task started', { workflowRunId: payload.workflowRunId });

    const nodes = Array.isArray(payload.nodes) ? payload.nodes : [];
    const edges = Array.isArray(payload.edges) ? payload.edges : [];


    // Build parent dependency map from edges
    const parentMap = new Map<string, string[]>();
    nodes.forEach((n) => parentMap.set(n.id, []));
    edges.forEach((e) => {
      const targets = parentMap.get(e.target) || [];
      targets.push(e.source);
      parentMap.set(e.target, targets);
    });

    // Get Prisma client instance when needed
    const prisma = getPrisma();

    const completed = new Set<string>();

    try {
      while (completed.size < nodes.length) {
        const ready = nodes.filter((n) => {
          if (completed.has(n.id)) return false;
          const parents = parentMap.get(n.id) || [];
          return parents.every((p) => completed.has(p));
        });

        if (ready.length === 0) {
          throw new Error('Cannot progress workflow execution: possible cycle or missing dependencies');
        }

        // Execute ready nodes in parallel
        const promises = ready.map(async (n) => {
          const nodeType = n.type || 'unknown';

          // Create NodeRun record if workflowRunId provided
          let nodeRunId: string | null = null;
          if (payload.workflowRunId) {
            const nr = await prisma.nodeRun.create({
              data: {
                workflowRunId: payload.workflowRunId,
                nodeId: n.id,
                nodeType,
                status: 'running',
              },
            });
            nodeRunId = nr.id;
          }

          try {
            let output: any = null;

            if (nodeType === 'text') {
              const textValue = n.data?.text ?? n.data?.label ?? 'Sample text';
              const res = await tasks.triggerAndWait('execute-text-node', { text: textValue });
              output = res.ok ? res.output : { error: res.error };
            } else if (nodeType === 'llm') {
              const promptValue = n.data?.prompt ?? n.data?.label ?? 'Generate something';
              const res = await tasks.triggerAndWait('execute-llm-node', { prompt: promptValue });
              output = res.ok ? res.output : { error: res.error };
            } else if (nodeType === 'cropImage') {
              const imageUrl = n.data?.imageUrl ?? n.data?.label ?? '';
              const x = n.data?.x ?? 0;
              const y = n.data?.y ?? 0;
              const width = n.data?.width ?? 100;
              const height = n.data?.height ?? 100;
              const res = await tasks.triggerAndWait('execute-crop-image-node', { imageUrl, x, y, width, height });
              output = res.ok ? res.output : { error: res.error };
            } else if (nodeType === 'extractFrame') {
              const videoUrl = n.data?.videoUrl ?? n.data?.label ?? '';
              const timestamp = n.data?.timestamp ?? '00:00:01';
              const res = await tasks.triggerAndWait('execute-extract-frame-node', { videoUrl, timestamp });
              output = res.ok ? res.output : { error: res.error };
            } else {
              // Unknown node type — simulate processing
              await new Promise((r) => setTimeout(r, 300));
              output = { message: `Completed simulated node ${n.id}` };
            }

            // Mark node run completed
            if (nodeRunId) {
              await prisma.nodeRun.update({ where: { id: nodeRunId }, data: { status: 'completed', finishedAt: new Date(), output } });
            }

            return n.id;
          } catch (err) {
            console.error('Error executing node', n.id, err);
            if (nodeRunId) {
              await prisma.nodeRun.update({ where: { id: nodeRunId }, data: { status: 'error', finishedAt: new Date(), output: { error: String(err) } } });
            }
            throw err;
          }
        });

        const finishedIds = await Promise.all(promises);
        finishedIds.forEach((id) => completed.add(id));
      }

      // Mark workflow run completed if provided
      if (payload.workflowRunId) {
        await prisma.workflowRun.update({ where: { id: payload.workflowRunId }, data: { status: 'completed', finishedAt: new Date() } });
      }

      console.log('✅ workflow-execution-task completed successfully');

      return { ok: true };
    } catch (err) {
      console.error('❌ workflow-execution-task failed:', err);
      if (payload.workflowRunId) {
        await prisma.workflowRun.update({ where: { id: payload.workflowRunId }, data: { status: 'error', finishedAt: new Date() } });
      }
      throw err instanceof Error ? err : new Error(String(err));
    }
  },
});

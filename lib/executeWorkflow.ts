import { Node, Edge } from 'reactflow';

/**
 * Processes a workflow graph (DAG) and determines execution order
 * Returns nodes in topological order
 */
export function getExecutionOrder(nodes: Node[], edges: Edge[]): Node[] {
  // Build adjacency list and calculate in-degrees
  const adjacencyList = new Map<string, string[]>();
  const inDegree = new Map<string, number>();
  
  // Initialize all nodes with 0 in-degree
  nodes.forEach(node => {
    adjacencyList.set(node.id, []);
    inDegree.set(node.id, 0);
  });
  
  // Build graph
  edges.forEach(edge => {
    const sourceId = edge.source;
    const targetId = edge.target;
    
    adjacencyList.get(sourceId)?.push(targetId);
    inDegree.set(targetId, (inDegree.get(targetId) || 0) + 1);
  });
  
  // Topological sort using Kahn's algorithm
  const queue: string[] = [];
  const executionOrder: Node[] = [];
  
  // Add all nodes with 0 in-degree to queue
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) {
      queue.push(nodeId);
    }
  });
  
  // Process nodes in topological order
  while (queue.length > 0) {
    const currentNodeId = queue.shift()!;
    const currentNode = nodes.find(n => n.id === currentNodeId);
    
    if (currentNode) {
      executionOrder.push(currentNode);
    }
    
    // Reduce in-degree for all neighbors
    const neighbors = adjacencyList.get(currentNodeId) || [];
    neighbors.forEach(neighborId => {
      const newDegree = (inDegree.get(neighborId) || 0) - 1;
      inDegree.set(neighborId, newDegree);
      
      if (newDegree === 0) {
        queue.push(neighborId);
      }
    });
  }
  
  // Check for cycles (if not all nodes were processed)
  if (executionOrder.length !== nodes.length) {
    console.warn('Workflow contains cycles or disconnected nodes');
  }
  
  return executionOrder;
}

/**
 * Simulates execution of a workflow with delays
 */
export async function executeWorkflow(
  nodes: Node[],
  edges: Edge[],
  onStatusChange: (status: 'running' | 'completed' | 'error') => void,
  workflowRunId?: string
): Promise<{ runId: string; status: 'completed' | 'error'; startedAt: string; finishedAt: string } | null> {
  try {
    // Do not change the caller status here; caller should set 'running' before calling.
    const res = await fetch('/api/workflows/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges, workflowRunId }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.error('Failed to run workflow (mock):', res.status, text);
      onStatusChange('error');
      return null;
    }

    const data = await res.json();

    if (!data || !data.runId) {
      console.error('Invalid response from mock workflow run:', data);
      onStatusChange('error');
      return null;
    }

    // Signal completion status to caller
    if (data.status === 'completed') onStatusChange('completed');
    else onStatusChange('error');

    return { runId: data.runId, status: data.status, startedAt: data.startedAt, finishedAt: data.finishedAt };
  } catch (err) {
    console.error('Error calling mock workflow run API:', err);
    onStatusChange('error');
    return null;
  }
}

/**
 * Simulates execution of a single node
 */
async function executeNode(node: Node, workflowRunId?: string): Promise<void> {
  const nodeType = node.type || 'unknown';
  const nodeLabel = node.data?.label || node.id;
  
  console.log(`⚡ Executing ${nodeType} node: ${nodeLabel}`);
  
  // If a workflowRunId is provided, create a NodeRun record before executing
  let nodeRunId: string | null = null;
  if (workflowRunId) {
    try {
      const cr = await fetch(`/api/workflow-runs/${workflowRunId}/node-runs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodeId: node.id, nodeType }),
      });
      if (cr.ok) {
        try {
          const jr = await cr.json();
          nodeRunId = jr.id ?? null;
          console.log('Created NodeRun:', nodeRunId);
        } catch (err) {
          console.warn('NodeRun create returned non-JSON response', err);
        }
      } else {
        const text = await cr.text().catch(() => '');
        console.warn('Failed to create NodeRun record:', cr.status, text);
      }
    } catch (err) {
      console.error('Failed to create NodeRun record:', err);
    }
  }
  // If this is a text node, call the Trigger.dev task via our server API
  if (nodeType === 'text') {
    const textValue = node.data?.text ?? node.data?.label ?? 'Sample text';

    console.log(`→ Triggering execute-text-node with text: ${textValue}`);

    try {
      const res = await fetch('/api/execute-text-node', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textValue }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`execute-text-node API error: ${res.status} ${text}`);
      }

      let data: any = null;
      try {
        data = await res.json();
      } catch (err) {
        throw new Error('execute-text-node returned non-JSON response');
      }

      console.log('← execute-text-node response:', data);
    } catch (err) {
      console.error('Error calling execute-text-node API:', err);
      // update node run as error if exists
      if (nodeRunId) {
        await fetch(`/api/node-runs/${nodeRunId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'error', finishedAt: new Date().toISOString() }),
        });
      }
      throw err;
    }
    // mark node run completed
    if (nodeRunId) {
      await fetch(`/api/node-runs/${nodeRunId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed', finishedAt: new Date().toISOString() }),
      });
    }
  } else if (nodeType === 'llm') {
    const promptValue = node.data?.prompt ?? node.data?.label ?? 'Generate something';

    console.log(`→ Triggering execute-llm-node with prompt: ${promptValue}`);

    let data: any = null;
    try {
      const res = await fetch('/api/execute-llm-node', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptValue }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`execute-llm-node API error: ${res.status} ${text}`);
      }

      try {
        data = await res.json();
      } catch (err) {
        throw new Error('execute-llm-node returned non-JSON response');
      }

      if (data?.success) {
        console.log('← execute-llm-node output:', data.output);
      } else {
        console.error('execute-llm-node returned error:', data?.error ?? data);
        throw new Error(data?.error ?? 'execute-llm-node failed');
      }
    } catch (err) {
      console.error('Error calling execute-llm-node API:', err);
      if (nodeRunId) {
        await fetch(`/api/node-runs/${nodeRunId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'error', finishedAt: new Date().toISOString() }),
        });
      }
      throw err;
    }

    if (nodeRunId) {
      await fetch(`/api/node-runs/${nodeRunId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed', finishedAt: new Date().toISOString(), output: { output: data?.output } }),
      });
    }
  } else if (nodeType === 'cropImage') {
    const imageUrl = node.data?.imageUrl ?? node.data?.label ?? '';
    const x = node.data?.x ?? 0;
    const y = node.data?.y ?? 0;
    const width = node.data?.width ?? 100;
    const height = node.data?.height ?? 100;

    console.log(`→ Triggering execute-crop-image-node with imageUrl: ${imageUrl}`);

    let data: any = null;
    try {
      const res = await fetch('/api/execute-crop-image-node', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl, x, y, width, height }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`execute-crop-image-node API error: ${res.status} ${text}`);
      }

      try {
        data = await res.json();
      } catch (err) {
        throw new Error('execute-crop-image-node returned non-JSON response');
      }

      if (data?.success) {
        console.log('← execute-crop-image-node outputImageUrl:', data.outputImageUrl);
      } else {
        console.error('execute-crop-image-node returned error:', data?.error ?? data);
        throw new Error(data?.error ?? 'execute-crop-image-node failed');
      }
    } catch (err) {
      console.error('Error calling execute-crop-image-node API:', err);
      if (nodeRunId) {
        await fetch(`/api/node-runs/${nodeRunId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'error', finishedAt: new Date().toISOString() }),
        });
      }
      throw err;
    }

    if (nodeRunId) {
      await fetch(`/api/node-runs/${nodeRunId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed', finishedAt: new Date().toISOString(), output: { outputImageUrl: data?.outputImageUrl } }),
      });
    }
  } else if (nodeType === 'extractFrame') {
    const videoUrl = node.data?.videoUrl ?? node.data?.label ?? '';
    const timestamp = node.data?.timestamp ?? '00:00:01';

    console.log(`→ Triggering execute-extract-frame-node with videoUrl: ${videoUrl} timestamp: ${timestamp}`);

    let data: any = null;
    try {
      const res = await fetch('/api/execute-extract-frame-node', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl, timestamp }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`execute-extract-frame-node API error: ${res.status} ${text}`);
      }

      try {
        data = await res.json();
      } catch (err) {
        throw new Error('execute-extract-frame-node returned non-JSON response');
      }

      if (data?.success) {
        console.log('← execute-extract-frame-node frameImageUrl:', data.frameImageUrl);
      } else {
        console.error('execute-extract-frame-node returned error:', data?.error ?? data);
        throw new Error(data?.error ?? 'execute-extract-frame-node failed');
      }
    } catch (err) {
      console.error('Error calling execute-extract-frame-node API:', err);
      if (nodeRunId) {
        await fetch(`/api/node-runs/${nodeRunId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'error', finishedAt: new Date().toISOString() }),
        });
      }
      throw err;
    }

    if (nodeRunId) {
      await fetch(`/api/node-runs/${nodeRunId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed', finishedAt: new Date().toISOString(), output: { frameImageUrl: data?.frameImageUrl } }),
      });
    }
  } else {
    // Simulate processing time (500-800ms random delay)
    const delay = 500 + Math.random() * 300;
    await new Promise(resolve => setTimeout(resolve, delay));

    // Log completion
    console.log(`✓ Completed ${nodeType} node: ${nodeLabel}`);

    if (nodeRunId) {
      await fetch(`/api/node-runs/${nodeRunId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed', finishedAt: new Date().toISOString() }),
      });
    }
  }
}

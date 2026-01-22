'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/TopBar';
import LeftSidebar from '@/components/LeftSidebar';
import WorkflowCanvas from '@/components/WorkflowCanvas';
import RightSidebar from '@/components/RightSidebar';
import { Node, Edge } from 'reactflow';
import { WorkflowRun } from '@/types/workflow';

export default function BuilderPage() {
  const [mounted, setMounted] = useState(false);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [workflowHistory, setWorkflowHistory] = useState<WorkflowRun[]>([]);
  const [status, setStatus] = useState<'idle' | 'running' | 'completed' | 'error'>('idle');

  // Workflow title state (session-persistent)
  const [workflowName, setWorkflowName] = useState<string>('My Workflow');

  // Load persisted title from sessionStorage on client mount
  useEffect(() => {
    try {
      const s = sessionStorage.getItem('workflow:title');
      if (s) setWorkflowName(s);
    } catch (err) {
      // ignore
    }
  }, []);

  useEffect(() => {
    setMounted(true);

    return () => {
      // cleanup if needed later
    };
  }, []);

  // persist title to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('workflow:title', workflowName);
    } catch (err) {
      // ignore
    }
  }, [workflowName]);

  // Load workflow history from localStorage (client-only)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('workflow:history');
      if (raw) {
        const parsed = JSON.parse(raw) as any[];
        const mapped = parsed.map((r) => ({
          runId: r.runId,
          timestamp: new Date(r.timestamp),
          status: r.status,
          duration: r.duration,
        } as WorkflowRun));
        setWorkflowHistory(mapped);
      }
    } catch (err) {
      // ignore
    }
  }, []);

  // Persist workflow history to localStorage
  useEffect(() => {
    try {
      const serializable = workflowHistory.map((r) => ({
        runId: r.runId,
        timestamp: r.timestamp.toISOString(),
        status: r.status,
        duration: r.duration,
      }));
      localStorage.setItem('workflow:history', JSON.stringify(serializable));
    } catch (err) {
      // ignore
    }
  }, [workflowHistory]);

  const selectedNode = nodes.find(node => node.id === selectedNodeId) || null;
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  const handleRunWorkflow = async () => {
    if (!nodes || nodes.length === 0) {
      console.warn('No nodes to run');
      return;
    }

    // Simulated UI-only execution (no API calls)
    setStatus('running');
    const startedAt = new Date();

    setTimeout(() => {
      const finishedAt = new Date();
      const duration = finishedAt.getTime() - startedAt.getTime();
      const id = `run_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

      const entry = {
        runId: id,
        timestamp: startedAt,
        status: 'completed',
        duration,
      } as WorkflowRun;

      setWorkflowHistory((prev) => [entry, ...prev]);
      setStatus('completed');

      // Keep completed visible briefly, then return to idle
      setTimeout(() => setStatus('idle'), 2000);
    }, 1500);
  };
  if (!mounted) return null;

  return (
    <div className="h-screen flex flex-col">
      <TopBar 
        nodes={nodes}
        edges={edges}
        status={status}
        onRunWorkflow={handleRunWorkflow}
        workflowName={workflowName}
        setWorkflowName={setWorkflowName}
        onToggleLeft={() => setLeftOpen((v) => !v)}
        onToggleRight={() => setRightOpen((v) => !v)}
      />
      <div className="flex-1 md:flex md:overflow-hidden relative">
        <LeftSidebar mobileOpen={leftOpen} onClose={() => setLeftOpen(false)} />
        <WorkflowCanvas 
          selectedNodeId={selectedNodeId}
          onNodeSelect={setSelectedNodeId}
          onNodesChange={setNodes}
          onEdgesChange={setEdges}
        />
        <RightSidebar 
          selectedNode={selectedNode}
          workflowHistory={workflowHistory}
          mobileOpen={rightOpen}
          onClose={() => setRightOpen(false)}
        />
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { UserButton } from '@clerk/nextjs';
import { Play, CheckCircle2, Loader2 } from 'lucide-react';
import { Menu, Settings } from 'lucide-react';
import { Node, Edge } from 'reactflow';

type WorkflowStatus = 'idle' | 'running' | 'completed' | 'error';

interface TopBarProps {
  nodes: Node[];
  edges: Edge[];
  status: WorkflowStatus;
  onRunWorkflow: () => void;
  workflowName: string;
  setWorkflowName: (name: string) => void;
  onToggleLeft?: () => void;
  onToggleRight?: () => void;
}

export default function TopBar({ nodes, edges, status, onRunWorkflow, workflowName, setWorkflowName, onToggleLeft, onToggleRight }: TopBarProps) {
  // workflowName is controlled by parent (BuilderPage)
  const [isEditingName, setIsEditingName] = useState(false);

  const handleRunWorkflow = () => {
    if (nodes.length === 0) {
      console.warn('No nodes to execute');
      return;
    }
    onRunWorkflow();
  };

  const getStatusDisplay = () => {
    switch (status) {
      case 'running':
        return {
          text: 'Running',
          icon: <Loader2 className="w-4 h-4 animate-spin" />,
          color: 'text-blue-400',
        };
      case 'completed':
        return {
          text: 'Completed',
          icon: <CheckCircle2 className="w-4 h-4" />,
          color: 'text-green-400',
        };
      case 'error':
        return {
          text: 'Error',
          icon: null,
          color: 'text-red-400',
        };
      default:
        return {
          text: 'Idle',
          icon: null,
          color: 'text-gray-400',
        };
    }
  };

  const statusDisplay = getStatusDisplay();

  return (
    <div className="h-14 md:h-16 bg-[#0B0F14]/80 backdrop-blur-md border-b border-[#1F2937] flex items-center justify-between px-3 md:px-6 fixed top-0 left-0 right-0 z-[100]">
      {/* Left side - Workflow Name */}
      <div className="flex items-center flex-1 min-w-0 mr-2 md:mr-0">
        <button
          onClick={() => (onToggleLeft ? onToggleLeft() : undefined)}
          className="md:hidden p-2 -ml-2 rounded-lg hover:bg-[#1a1f2e] text-gray-400 active:scale-95 transition-all"
          aria-label="Toggle nodes sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center min-w-0">
          {isEditingName ? (
            <input
              type="text"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setIsEditingName(false);
                }
              }}
              className="text-sm md:text-lg font-semibold text-gray-100 bg-[#1a1f2e] border border-[#4B5563] rounded-lg px-2 md:px-3 py-1 focus:outline-none focus:border-[#6366F1] transition-all w-full max-w-[150px] md:max-w-xs"
              autoFocus
            />
          ) : (
            <h1
              className="text-sm md:text-base lg:text-lg font-semibold text-gray-100 cursor-pointer hover:text-white transition-all px-2 py-1 rounded-lg hover:bg-[#1a1f2e] truncate"
              onClick={() => setIsEditingName(true)}
            >
              {workflowName}
            </h1>
          )}
        </div>
      </div>

      {/* Right side - Status and Actions */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Status Indicator - Mobile optimized */}
        <div className="hidden sm:flex items-center space-x-1 md:space-x-2 bg-[#1a1f2e] px-2 md:px-3 py-1.5 rounded-full border border-[#2d3548]">
          <div className={`w-2 h-2 rounded-full ${status === 'running' ? 'bg-blue-400 animate-pulse' : status === 'completed' ? 'bg-green-400' : 'bg-gray-500'}`} />
          <span className={`text-[10px] md:text-xs font-semibold uppercase tracking-wider ${statusDisplay.color}`}>
            {statusDisplay.text}
          </span>
        </div>

        {/* Run Button */}
        <button
          onClick={handleRunWorkflow}
          disabled={status === 'running'}
          className="flex items-center space-x-1 md:space-x-2 px-3 md:px-5 py-2 bg-gradient-to-r from-[#6366F1] to-[#818CF8] text-white rounded-xl font-bold hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          <Play className="w-3.5 h-3.5 md:w-4 h-4 fill-current" />
          <span className="text-xs md:text-sm">Run</span>
        </button>

        <div className="w-px h-6 bg-[#1F2937] mx-1 hidden md:block" />

        <button
          onClick={() => (onToggleRight ? onToggleRight() : undefined)}
          className="p-2 rounded-lg hover:bg-[#1a1f2e] text-gray-400 active:scale-95 transition-all"
          aria-label="Toggle settings sidebar"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* User Button */}
        <div className="hidden md:block">
          <UserButton afterSignOutUrl="/login" />
        </div>
      </div>
    </div>
  );
}

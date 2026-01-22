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
    <div className="h-12 md:h-16 bg-[#0B0F14] border-b border-[#1F2937] flex items-center justify-between px-2 md:px-6 fixed top-0 left-0 right-0 z-10">
      {/* Left side - Workflow Name */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Mobile menu button */}
        <button
          onClick={() => (onToggleLeft ? onToggleLeft() : undefined)}
          className="md:hidden mr-1 p-2 rounded-md hover:bg-[#1a1f2e] text-gray-400"
          aria-label="Toggle nodes sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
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
            className="text-lg font-semibold text-gray-100 bg-[#1a1f2e] border border-[#4B5563] rounded px-3 py-1 focus:outline-none focus:border-[#6366F1] transition-colors"
            autoFocus
          />
        ) : (
          <h1
            className="text-base md:text-lg font-semibold text-gray-100 cursor-pointer hover:text-white transition-colors px-2 md:px-3 py-1 rounded hover:bg-[#1a1f2e]"
            onClick={() => setIsEditingName(true)}
          >
            {workflowName}
          </h1>
        )}
      </div>

      {/* Right side - Status and Actions */}
      <div className="flex items-center space-x-2 md:space-x-6">
        {/* Mobile settings button */}
        <button
          onClick={() => (onToggleRight ? onToggleRight() : undefined)}
          className="md:hidden p-2 rounded-md hover:bg-[#1a1f2e] text-gray-400"
          aria-label="Toggle settings sidebar"
        >
          <Settings className="w-5 h-5" />
        </button>
        {/* Status Indicator */}
        <div className="flex items-center space-x-1 md:space-x-2">
          {statusDisplay.icon}
          <span className={`text-xs md:text-sm font-medium ${statusDisplay.color}`}>
            {statusDisplay.text}
          </span>
        </div>

        {/* Run Button */}
        <button
          onClick={handleRunWorkflow}
          disabled={status === 'running'}
          className="flex items-center space-x-1 md:space-x-2 px-3 md:px-5 py-2 bg-[#6366F1] text-white rounded-lg font-medium hover:bg-[#5558E3] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:ring-offset-2 focus:ring-offset-[#0B0F14] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#6366F1]/20"
        >
          <Play className="w-4 h-4" />
          <span className="text-xs md:text-base">Run</span>
        </button>

        {/* User Button */}
        <div className="border-l border-[#1F2937] pl-2 md:pl-6 hidden md:block">
          <UserButton afterSignOutUrl="/login" />
        </div>
      </div>
    </div>
  );
}

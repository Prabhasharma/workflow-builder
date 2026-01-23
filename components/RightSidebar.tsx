'use client';

import { Node } from 'reactflow';
import { WorkflowRun } from '@/types/workflow';
import { Clock, CheckCircle2, XCircle, Settings, ChevronRight } from 'lucide-react';

interface RightSidebarProps {
  selectedNode: Node | null;
  workflowHistory: WorkflowRun[];
}

interface RightSidebarPropsExtended extends RightSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export default function RightSidebar({ selectedNode, workflowHistory, mobileOpen = false, onClose }: RightSidebarPropsExtended) {
  return (
    <>
      {/* Desktop */}
      <>
        {/* Desktop */}
        <div className="hidden md:flex w-80 bg-[#0B0F14] border-l border-[#1F2937] flex-col h-full z-20 shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-[#1F2937]">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
              {selectedNode ? 'Properties' : 'Run History'}
            </h2>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-[#1F2937]">
            {!selectedNode ? (
              workflowHistory.length === 0 ? (
                <div className="text-center py-20 px-4">
                  <div className="w-16 h-16 bg-[#1a1f2e] rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#2d3548]">
                    <Clock className="w-8 h-8 text-gray-600" />
                  </div>
                  <p className="text-gray-400 text-sm font-semibold">No runs yet</p>
                  <p className="text-gray-600 text-xs mt-2 leading-relaxed">
                    Execute your workflow to see<br />detailed execution history.
                  </p>
                </div>
              ) : (
                <WorkflowHistory history={workflowHistory} />
              )
            ) : (
              <NodeSettings node={selectedNode} />
            )}
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`md:hidden fixed inset-y-0 right-0 z-[110] w-[85%] max-w-sm transform bg-[#0B0F14] border-l border-[#1F2937] transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${mobileOpen ? 'translate-x-0 shadow-[0_0_100px_rgba(0,0,0,0.8)]' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full safe-area-inset-top">
            <div className="p-5 border-b border-[#1F2937] flex items-center justify-between bg-[#1a1f2e]/20">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#6366F1] flex items-center justify-center">
                  <Settings className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-lg font-bold text-white">{selectedNode ? 'Node Settings' : 'Workflow History'}</h2>
              </div>
              <button
                onClick={() => onClose?.()}
                className="p-2 rounded-xl bg-[#1a1f2e] text-gray-400 hover:text-white border border-[#2d3548]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 pb-10">
              {!selectedNode ? (
                workflowHistory.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-16 h-16 bg-[#1a1f2e] rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#2d3548]">
                      <Clock className="w-8 h-8 text-gray-600" />
                    </div>
                    <p className="text-gray-400 text-sm font-bold">No history available</p>
                    <p className="text-gray-600 text-xs mt-2">Run the workflow to see logs</p>
                  </div>
                ) : (
                  <WorkflowHistory history={workflowHistory} />
                )
              ) : (
                <NodeSettings node={selectedNode} />
              )}
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden fixed inset-0 z-[105] bg-black/60 backdrop-blur-sm transition-opacity duration-500"
            onClick={() => onClose?.()}
          />
        )}
      </>
    </>
  );
}

function WorkflowHistory({ history }: { history: WorkflowRun[] }) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  };

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  return (
    <div className="space-y-3">
      {history.map((run) => (
        <div
          key={run.runId}
          className="bg-[#1a1f2e] border border-[#2d3548] rounded-lg p-4 hover:border-[#4B5563] transition-colors"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              {run.status === 'completed' ? (
                <CheckCircle2 className="w-4 h-4 text-green-400" />
              ) : (
                <XCircle className="w-4 h-4 text-red-400" />
              )}
              <span className={`text-sm font-medium ${run.status === 'completed' ? 'text-green-400' : 'text-red-400'
                }`}>
                {run.status === 'completed' ? 'Completed' : 'Error'}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {formatDuration(run.duration)}
            </span>
          </div>

          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            <span>{formatDate(run.timestamp)}</span>
          </div>

          <div className="mt-2 text-xs text-gray-500 font-mono">
            {run.runId}
          </div>
        </div>
      ))}
    </div>
  );
}

function NodeSettings({ node }: { node: Node }) {
  const nodeType = node.type || 'default';

  switch (nodeType) {
    case 'text':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Text Content
            </label>
            <textarea
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 resize-none focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="Enter text content..."
              rows={6}
              defaultValue={node.data?.text || ''}
            />
          </div>
          <p className="text-xs text-gray-500">
            This text will be passed to the next node
          </p>
        </div>
      );

    case 'uploadImage':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Image Upload
            </label>
            <div className="border-2 border-dashed border-[#4B5563] rounded-lg p-8 text-center bg-[#1a1f2e] hover:border-[#6366F1] transition-colors cursor-pointer">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-gray-400">Click to upload image</p>
              <p className="text-xs text-gray-600 mt-1">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Image URL (alternative)
            </label>
            <input
              type="text"
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>
      );

    case 'uploadVideo':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Video Upload
            </label>
            <div className="border-2 border-dashed border-[#4B5563] rounded-lg p-8 text-center bg-[#1a1f2e] hover:border-[#6366F1] transition-colors cursor-pointer">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-gray-400">Click to upload video</p>
              <p className="text-xs text-gray-600 mt-1">MP4, MOV, AVI up to 100MB</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Video URL (alternative)
            </label>
            <input
              type="text"
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="https://example.com/video.mp4"
            />
          </div>
        </div>
      );

    case 'llm':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Model
            </label>
            <select className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors">
              <option value="gemini">Gemini Pro</option>
              <option value="gpt-4">GPT-4</option>
              <option value="claude">Claude 3</option>
              <option value="llama">Llama 2</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              System Prompt
            </label>
            <textarea
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 resize-none focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="You are a helpful assistant..."
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              User Prompt
            </label>
            <textarea
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 resize-none focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="Enter your prompt..."
              rows={4}
              defaultValue={node.data?.prompt || ''}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Temperature: <span className="text-gray-400">0.7</span>
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              defaultValue="0.7"
              className="w-full"
            />
          </div>
        </div>
      );

    case 'cropImage':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Crop Settings
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Define the crop area as a percentage of the original image
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">X Position (%)</label>
              <input
                type="number"
                className="w-full p-2 bg-[#1a1f2e] border border-[#4B5563] rounded text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="0"
                min="0"
                max="100"
                defaultValue={node.data?.x || '0'}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Y Position (%)</label>
              <input
                type="number"
                className="w-full p-2 bg-[#1a1f2e] border border-[#4B5563] rounded text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="0"
                min="0"
                max="100"
                defaultValue={node.data?.y || '0'}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Width (%)</label>
              <input
                type="number"
                className="w-full p-2 bg-[#1a1f2e] border border-[#4B5563] rounded text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="100"
                min="1"
                max="100"
                defaultValue={node.data?.width || '100'}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Height (%)</label>
              <input
                type="number"
                className="w-full p-2 bg-[#1a1f2e] border border-[#4B5563] rounded text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="100"
                min="1"
                max="100"
                defaultValue={node.data?.height || '100'}
              />
            </div>
          </div>
          <div className="bg-[#1a1f2e] border border-[#4B5563] rounded-lg p-3">
            <p className="text-xs text-gray-400">Preview area will show here</p>
          </div>
        </div>
      );

    case 'extractFrame':
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Extraction Method
            </label>
            <select className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors">
              <option value="timestamp">By Timestamp</option>
              <option value="frame">By Frame Number</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Timestamp
            </label>
            <input
              type="text"
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="00:00:05"
              defaultValue={node.data?.timestamp || ''}
            />
            <p className="text-xs text-gray-500 mt-1">Format: HH:MM:SS</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Frame Number (alternative)
            </label>
            <input
              type="number"
              className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="150"
              defaultValue={node.data?.frameNumber || ''}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Output Format
            </label>
            <select className="w-full p-3 bg-[#1a1f2e] border border-[#4B5563] rounded-lg text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors">
              <option value="jpg">JPG</option>
              <option value="png">PNG</option>
              <option value="webp">WebP</option>
            </select>
          </div>
        </div>
      );

    default:
      return (
        <div className="text-center py-12 text-gray-500">
          <p className="text-sm">Node type: {nodeType}</p>
          <p className="text-xs mt-1">No settings available</p>
        </div>
      );
  }
}

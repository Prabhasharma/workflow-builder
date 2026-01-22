'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

interface NodeType {
  id: string;
  label: string;
  icon: string;
  type: string;
}

const nodeTypes: NodeType[] = [
  { id: 'text', label: 'Text Node', icon: '📝', type: 'text' },
  { id: 'uploadImage', label: 'Upload Image Node', icon: '🖼️', type: 'uploadImage' },
  { id: 'uploadVideo', label: 'Upload Video Node', icon: '🎥', type: 'uploadVideo' },
  { id: 'llm', label: 'Run Any LLM Node', icon: '🤖', type: 'llm' },
  { id: 'cropImage', label: 'Crop Image Node', icon: '✂️', type: 'cropImage' },
  { id: 'extractFrame', label: 'Extract Frame from Video Node', icon: '🎬', type: 'extractFrame' },
];

interface LeftSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export default function LeftSidebar({ mobileOpen = false, onClose }: LeftSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter nodes based on search query
  const filteredNodes = useMemo(() => {
    if (!searchQuery.trim()) return nodeTypes;
    const query = searchQuery.toLowerCase();
    return nodeTypes.filter(node => 
      node.label.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const onDragStart = (event: React.DragEvent, nodeType: string, label: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('label', label);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <div 
        className={`hidden md:flex relative bg-[#0B0F14] border-r border-[#1F2937] transition-all duration-300 ease-in-out flex flex-col ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
        style={{ height: 'calc(100vh - 4rem)' }}
      >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#1F2937]">
        {!isCollapsed && (
          <h2 className="text-lg font-semibold text-gray-100">Nodes</h2>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-md hover:bg-[#1a1f2e] text-gray-400 hover:text-gray-200 transition-colors ml-auto"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Content - only show when expanded */}
      {!isCollapsed && (
        <>
          {/* Search Input */}
          <div className="p-4 border-b border-[#1F2937]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search nodes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 bg-[#1a1f2e] border border-[#2d3548] rounded-md text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#4B5563] transition-colors"
              />
            </div>
          </div>

          {/* Quick Access Section */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Quick Access
              </h3>
            </div>
            
            <div className="space-y-2">
              {filteredNodes.length > 0 ? (
                filteredNodes.map((node) => (
                  <div
                    key={node.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, node.type, node.label)}
                    className="group flex items-center space-x-3 p-3 bg-[#1a1f2e] border border-[#2d3548] rounded-lg cursor-grab hover:bg-[#252d42] hover:border-[#4B5563] transition-all duration-150 active:cursor-grabbing"
                  >
                    <span className="text-2xl flex-shrink-0">{node.icon}</span>
                    <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">
                      {node.label}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No nodes found
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Collapsed state - show only icons */}
      {isCollapsed && (
        <div className="flex-1 overflow-y-auto p-2">
          <div className="space-y-2">
            {nodeTypes.map((node) => (
              <div
                key={node.id}
                draggable
                onDragStart={(e) => onDragStart(e, node.type, node.label)}
                className="flex items-center justify-center p-3 bg-[#1a1f2e] border border-[#2d3548] rounded-lg cursor-grab hover:bg-[#252d42] hover:border-[#4B5563] transition-all duration-150 active:cursor-grabbing"
                title={node.label}
              >
                <span className="text-xl">{node.icon}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>

      {/* Mobile drawer */}
      <div className={`md:hidden fixed inset-y-16 left-0 z-50 w-64 transform bg-[#0B0F14] border-r border-[#1F2937] transition-transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`} style={{ boxShadow: 'rgba(2,6,23,0.6) 0px 8px 24px' }}>
        <div className="flex items-center justify-between p-4 border-b border-[#1F2937]">
          <h2 className="text-lg font-semibold text-gray-100">Nodes</h2>
          <button onClick={() => onClose?.()} className="p-1 rounded-md text-gray-400 hover:bg-[#1a1f2e]">Close</button>
        </div>
        <div className="p-4 border-b border-[#1F2937]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-[#1a1f2e] border border-[#2d3548] rounded-md text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#4B5563] transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-3">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Quick Access</h3>
          </div>
          <div className="space-y-2">
            {filteredNodes.length > 0 ? (
              filteredNodes.map((node) => (
                <div key={node.id} className="flex items-center justify-between p-3 bg-[#1a1f2e] border border-[#2d3548] rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl flex-shrink-0">{node.icon}</span>
                    <span className="text-sm font-medium text-gray-200">{node.label}</span>
                  </div>
                  <button
                    onClick={() => window.dispatchEvent(new CustomEvent('add-node', { detail: { type: node.type, label: node.label } }))}
                    className="px-3 py-1 bg-[#6366F1] rounded text-white text-sm"
                  >
                    Add
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500 text-sm">No nodes found</div>
            )}
          </div>
        </div>
      </div>
      {/* Backdrop */}
      {mobileOpen && <div className="md:hidden fixed inset-0 z-40 bg-black/40" onClick={() => onClose?.()} />}
    </>
  );
}

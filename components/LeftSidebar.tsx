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
        className={`hidden md:flex relative bg-[#0B0F14] border-r border-[#1F2937] transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) flex flex-col ${isCollapsed ? 'w-16' : 'w-72'
          } h-full z-20 shadow-2xl`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#1F2937]">
          {!isCollapsed && (
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Nodes</h2>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-xl hover:bg-[#1a1f2e] text-gray-400 hover:text-[#6366F1] transition-all ml-auto bg-[#0B0F14] border border-[#1F2937]"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Content - only show when expanded */}
        {!isCollapsed && (
          <>
            {/* Search Input */}
            <div className="p-5 border-b border-[#1F2937] bg-[#0B0F14]/50">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-[#6366F1] transition-colors" />
                <input
                  type="text"
                  placeholder="Search nodes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-[#1a1f2e]/50 border border-[#2d3548] rounded-xl text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]/50 transition-all"
                />
              </div>
            </div>

            {/* Quick Access Section */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-[#1F2937] hover:scrollbar-thumb-[#4B5563]">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-1 h-3 bg-[#6366F1] rounded-full" />
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Library
                  </h3>
                </div>

                <div className="grid gap-3">
                  {filteredNodes.length > 0 ? (
                    filteredNodes.map((node) => (
                      <div
                        key={node.id}
                        draggable
                        onDragStart={(e) => onDragStart(e, node.type, node.label)}
                        className="group flex items-center space-x-4 p-3.5 bg-[#1a1f2e]/40 border border-[#2d3548] rounded-2xl cursor-grab hover:bg-[#1a1f2e] hover:border-[#6366F1]/50 hover:shadow-lg transition-all duration-200 active:cursor-grabbing active:scale-[0.98]"
                      >
                        <div className="w-10 h-10 flex items-center justify-center bg-[#0B0F14] rounded-xl border border-[#2d3548] group-hover:border-[#6366F1]/30 group-hover:bg-[#1a1f2e] transition-all">
                          <span className="text-xl">{node.icon}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                          {node.label}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 rounded-2xl border border-dashed border-[#2d3548]">
                      <p className="text-gray-500 text-sm">No components found</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Collapsed state - show only icons */}
        {isCollapsed && (
          <div className="flex-1 overflow-y-auto p-3 space-y-3 pt-6">
            {nodeTypes.map((node) => (
              <div
                key={node.id}
                draggable
                onDragStart={(e) => onDragStart(e, node.type, node.label)}
                className="group w-10 h-10 flex items-center justify-center bg-[#1a1f2e]/40 border border-[#2d3548] rounded-xl cursor-grab hover:bg-[#6366F1]/10 hover:border-[#6366F1]/50 transition-all duration-200 active:scale-90"
                title={node.label}
              >
                <span className="text-xl group-hover:scale-110 transition-transform">{node.icon}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden fixed inset-y-0 left-0 z-[110] w-[85%] max-w-sm transform bg-[#0B0F14] border-r border-[#1F2937] transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${mobileOpen ? 'translate-x-0 outline-none shadow-[0_0_100px_rgba(0,0,0,0.8)]' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full safe-area-inset-top">
          <div className="flex items-center justify-between p-5 border-b border-[#1F2937] bg-[#1a1f2e]/20">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#6366F1] flex items-center justify-center">
                <Search className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-lg font-bold text-white">Component Library</h2>
            </div>
            <button
              onClick={() => onClose?.()}
              className="p-2 rounded-xl bg-[#1a1f2e] text-gray-400 hover:text-white border border-[#2d3548]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search components..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-3 bg-[#1a1f2e] border border-[#2d3548] rounded-2xl text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-10 space-y-4">
            {filteredNodes.length > 0 ? (
              filteredNodes.map((node) => (
                <div key={node.id} className="group flex items-center justify-between p-4 bg-[#1a1f2e]/60 border border-[#2d3548] rounded-2xl active:bg-[#1a1f2e] active:border-[#6366F1]/30 transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#0B0F14] rounded-2xl border border-[#2d3548]">
                      <span className="text-2xl">{node.icon}</span>
                    </div>
                    <div>
                      <span className="text-sm font-bold text-gray-200 block">{node.label}</span>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest">{node.type}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('add-node', { detail: { type: node.type, label: node.label } }));
                      onClose?.();
                    }}
                    className="h-10 px-5 bg-[#6366F1] rounded-xl text-white text-xs font-bold shadow-lg shadow-[#6366F1]/20 active:scale-95 transition-all"
                  >
                    Add
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p>No components match your search</p>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-[105] bg-black/60 backdrop-blur-sm transition-opacity duration-500"
          onClick={() => onClose?.()}
        />
      )}
    </>
  );
}

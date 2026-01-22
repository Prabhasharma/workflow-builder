'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

interface ExtractFrameNodeData {
  label?: string;
  frameNumber?: number;
  timestamp?: string;
}

function ExtractFrameNode({ data, selected }: NodeProps<ExtractFrameNodeData>) {
  return (
    <div className={`bg-[#1a1f2e] border-2 rounded-lg shadow-lg min-w-[180px] md:min-w-[250px] transition-all ${
      selected ? 'border-[#6366F1]' : 'border-[#4B5563]'
    }`}>
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-[#6366F1] !border-2 !border-white"
      />
      
      <div className="p-2 md:p-4">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-lg md:text-xl">🎬</span>
          <span className="font-semibold text-gray-100 text-xs md:text-sm">Extract Frame from Video</span>
        </div>
        <div className="space-y-2">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Frame Number</label>
            <input
              type="number"
              className="w-full p-1 md:p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-xs md:text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="e.g. 120"
              defaultValue={data?.frameNumber || ''}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Or Timestamp</label>
            <input
              type="text"
              className="w-full p-1 md:p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-xs md:text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
              placeholder="e.g. 00:01:23"
              defaultValue={data?.timestamp || ''}
            />
          </div>
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-[#6366F1] !border-2 !border-white"
      />
    </div>
  );
}

export default memo(ExtractFrameNode);

'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

interface UploadVideoNodeData {
  label?: string;
  videoUrl?: string;
}

function UploadVideoNode({ data, selected }: NodeProps<UploadVideoNodeData>) {
  return (
    <div className={`bg-[#1a1f2e] border-2 rounded-lg shadow-lg min-w-[250px] transition-all ${
      selected ? 'border-[#6366F1]' : 'border-[#4B5563]'
    }`}>
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-[#6366F1] !border-2 !border-white"
      />
      
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xl">🎥</span>
          <span className="font-semibold text-gray-100 text-sm">Upload Video</span>
        </div>
        <div className="border-2 border-dashed border-[#4B5563] rounded-lg p-6 text-center bg-[#0B0F14] hover:border-[#6366F1] transition-colors">
          <p className="text-sm text-gray-400">Click to upload video</p>
          <p className="text-xs text-gray-600 mt-1">MP4, MOV, AVI up to 100MB</p>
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

export default memo(UploadVideoNode);

'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

interface CropImageNodeData {
  label?: string;
  width?: number;
  height?: number;
  x?: number;
  y?: number;
}

function CropImageNode({ data, selected }: NodeProps<CropImageNodeData>) {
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
        <div className="flex items-center space-x-2 mb-2 md:mb-3">
          <span className="text-lg md:text-xl">✂️</span>
          <span className="font-semibold text-gray-100 text-xs md:text-sm">Crop Image</span>
        </div>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">X %</label>
              <input
                type="number"
                className="w-full p-1 md:p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-xs md:text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="0"
                defaultValue={data?.x || ''}
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Y %</label>
              <input
                type="number"
                className="w-full p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="0"
                defaultValue={data?.y || ''}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Width %</label>
              <input
                type="number"
                className="w-full p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="100"
                defaultValue={data?.width || ''}
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Height %</label>
              <input
                type="number"
                className="w-full p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#6366F1] transition-colors"
                placeholder="100"
                defaultValue={data?.height || ''}
              />
            </div>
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

export default memo(CropImageNode);

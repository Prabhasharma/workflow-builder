'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

interface LLMNodeData {
  label?: string;
  prompt?: string;
  model?: string;
}

function LLMNode({ data, selected }: NodeProps<LLMNodeData>) {
  return (
    <div className={`bg-[#1a1f2e] border-2 rounded-lg shadow-lg min-w-[180px] md:min-w-[280px] transition-all ${
      selected ? 'border-[#6366F1]' : 'border-[#4B5563]'
    }`}>
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-[#6366F1] !border-2 !border-white"
      />
      
      <div className="p-2 md:p-4">
        <div className="flex items-center space-x-2 mb-2 md:mb-3">
          <span className="text-lg md:text-xl">🤖</span>
          <span className="font-semibold text-gray-100 text-xs md:text-sm">Run Any LLM Node</span>
        </div>
        <div className="space-y-2">
          <select className="w-full p-1 md:p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-xs md:text-sm text-gray-200 focus:outline-none focus:border-[#6366F1] transition-colors">
            <option value="gemini">Gemini Pro</option>
            <option value="gpt-4">GPT-4</option>
            <option value="claude">Claude 3</option>
          </select>
          <textarea
            className="w-full p-1 md:p-2 bg-[#0B0F14] border border-[#4B5563] rounded text-xs md:text-sm text-gray-200 placeholder-gray-500 resize-none focus:outline-none focus:border-[#6366F1] transition-colors"
            placeholder="Enter prompt..."
            defaultValue={data?.prompt || ''}
            rows={3}
          />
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

export default memo(LLMNode);

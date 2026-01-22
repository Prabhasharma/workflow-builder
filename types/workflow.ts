// Workflow type definitions

export type NodeType = 
  | 'text'
  | 'uploadImage'
  | 'uploadVideo'
  | 'llm'
  | 'cropImage'
  | 'extractFrame';

export interface NodePosition {
  x: number;
  y: number;
}

export interface NodeData {
  // Text Node
  text?: string;
  
  // Upload Image/Video Node
  imageUrl?: string;
  videoUrl?: string;
  fileName?: string;
  
  // LLM Node
  prompt?: string;
  model?: string;
  temperature?: number;
  
  // Crop Image Node
  width?: number;
  height?: number;
  cropX?: number;
  cropY?: number;
  
  // Extract Frame Node
  frameNumber?: number;
  timestamp?: string;
}

export interface WorkflowNode {
  id: string;
  type: NodeType;
  position: NodePosition;
  data: NodeData;
}

export interface NodeConnection {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  connections: NodeConnection[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkflowExecution {
  id: string;
  workflowId: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt: Date;
  completedAt?: Date;
  error?: string;
  outputs?: Record<string, any>;
}

export interface WorkflowRun {
  runId: string;
  timestamp: Date;
  status: 'completed' | 'error';
  duration?: number;
}

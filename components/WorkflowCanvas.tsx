'use client';

import { useCallback, useState, useRef, DragEvent, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  BackgroundVariant,
  Panel,
  ReactFlowInstance,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

// Import custom node components
import TextNode from './nodes/TextNode';
import UploadImageNode from './nodes/UploadImageNode';
import UploadVideoNode from './nodes/UploadVideoNode';
import LLMNode from './nodes/LLMNode';
import CropImageNode from './nodes/CropImageNode';
import ExtractFrameNode from './nodes/ExtractFrameNode';

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

let nodeId = 0;
const getNodeId = () => `node_${nodeId++}`;

// Register custom node types
const nodeTypes: NodeTypes = {
  text: TextNode,
  uploadImage: UploadImageNode,
  uploadVideo: UploadVideoNode,
  llm: LLMNode,
  cropImage: CropImageNode,
  extractFrame: ExtractFrameNode,
};

interface WorkflowCanvasProps {
  selectedNodeId: string | null;
  onNodeSelect: (nodeId: string | null) => void;
  onNodesChange: (nodes: Node[]) => void;
  onEdgesChange: (edges: Edge[]) => void;
}

export default function WorkflowCanvas({
  selectedNodeId,
  onNodeSelect,
  onNodesChange: onNodesUpdate,
  onEdgesChange: onEdgesUpdate
}: WorkflowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  // Persist nodes/edges keys
  const NODES_KEY = 'workflow:nodes';
  const EDGES_KEY = 'workflow:edges';

  // Restore nodes/edges from localStorage on first client render
  useEffect(() => {
    try {
      const rawNodes = localStorage.getItem(NODES_KEY);
      const rawEdges = localStorage.getItem(EDGES_KEY);

      if (rawNodes) {
        try {
          const parsedNodes = JSON.parse(rawNodes) as Node[];
          if (Array.isArray(parsedNodes) && parsedNodes.length > 0) {
            setNodes(parsedNodes);

            // Ensure module-level nodeId will not create collisions
            let maxId = -1;
            parsedNodes.forEach((n) => {
              const m = /^node_(\d+)$/.exec(n.id);
              if (m) {
                const v = parseInt(m[1], 10);
                if (!Number.isNaN(v) && v > maxId) maxId = v;
              }
            });
            if (maxId >= 0) {
              nodeId = maxId + 1;
            }
          }
        } catch (err) {
          console.warn('Failed to parse stored nodes', err);
        }
      }

      if (rawEdges) {
        try {
          const parsedEdges = JSON.parse(rawEdges) as Edge[];
          if (Array.isArray(parsedEdges) && parsedEdges.length > 0) {
            setEdges(parsedEdges);
          }
        } catch (err) {
          console.warn('Failed to parse stored edges', err);
        }
      }
    } catch (err) {
      // localStorage may be unavailable in some environments
      console.warn('localStorage access failed', err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync nodes with parent component
  useEffect(() => {
    onNodesUpdate(nodes);
  }, [nodes, onNodesUpdate]);

  // Sync edges with parent component
  useEffect(() => {
    onEdgesUpdate(edges);
  }, [edges, onEdgesUpdate]);

  // Persist nodes -> localStorage whenever they change (client-only)
  useEffect(() => {
    try {
      localStorage.setItem(NODES_KEY, JSON.stringify(nodes));
    } catch (err) {
      // ignore write errors (e.g., quota exceeded, unavailable)
      console.warn('Failed to persist nodes to localStorage', err);
    }
  }, [nodes]);

  // Persist edges -> localStorage whenever they change (client-only)
  useEffect(() => {
    try {
      localStorage.setItem(EDGES_KEY, JSON.stringify(edges));
    } catch (err) {
      console.warn('Failed to persist edges to localStorage', err);
    }
  }, [edges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onInit = useCallback((instance: ReactFlowInstance) => {
    setReactFlowInstance(instance);
  }, []);

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    onNodeSelect(node.id);
  }, [onNodeSelect]);

  const onPaneClick = useCallback(() => {
    onNodeSelect(null);
  }, [onNodeSelect]);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('label');

      if (!type || !reactFlowInstance) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: getNodeId(),
        type: type, // Use the node type from drag data
        position,
        data: {
          label,
          nodeType: type,
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // Prevent body scroll while interacting with canvas and enable add-node via event
  useEffect(() => {
    const wrapper = reactFlowWrapper.current;
    if (!wrapper) return;

    const onTouchStart = () => {
      try {
        document.body.style.overflow = 'hidden';
      } catch (e) { }
    };
    const onTouchEnd = () => {
      try {
        document.body.style.overflow = '';
      } catch (e) { }
    };

    const onAddNode = (e: any) => {
      const detail = e?.detail;
      if (!detail || !reactFlowInstance) return;
      const rect = wrapper.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + (rect.height / 2);
      const position = reactFlowInstance.screenToFlowPosition({ x: cx, y: cy });
      const newNode: Node = {
        id: getNodeId(),
        type: detail.type,
        position,
        data: { label: detail.label, nodeType: detail.type },
      };
      setNodes((nds) => nds.concat(newNode));
    };

    wrapper.addEventListener('touchstart', onTouchStart, { passive: true });
    wrapper.addEventListener('touchend', onTouchEnd);
    wrapper.addEventListener('touchcancel', onTouchEnd);
    window.addEventListener('add-node', onAddNode as EventListener);

    return () => {
      wrapper.removeEventListener('touchstart', onTouchStart as EventListener);
      wrapper.removeEventListener('touchend', onTouchEnd as EventListener);
      wrapper.removeEventListener('touchcancel', onTouchEnd as EventListener);
      window.removeEventListener('add-node', onAddNode as EventListener);
      try {
        document.body.style.overflow = '';
      } catch (e) { }
    };
  }, [reactFlowInstance, setNodes]);

  // Ensure React Flow recalculates size on mount and when the viewport changes (fix mobile stale width)
  useEffect(() => {
    if (!reactFlowInstance) return;

    // Only run fitView/resize handling on mobile to avoid desktop layout changes
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    if (!isMobile) return;

    try {
      reactFlowInstance.fitView({ padding: 0.1 });
    } catch (e) { }

    let t: any = null;
    const onResize = () => {
      if (t) clearTimeout(t);
      t = setTimeout(() => {
        try {
          reactFlowInstance.fitView({ padding: 0.1 });
        } catch (e) { }
      }, 120);
    };

    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (t) clearTimeout(t);
    };
  }, [reactFlowInstance]);

  // On mobile we position the canvas as an absolute fill of the builder area
  // Keep desktop layout untouched (md:static, md:flex-1)
  return (
    <div
      ref={reactFlowWrapper}
      className="workflow-canvas-wrapper bg-[#0B0F14] overflow-hidden relative md:static md:flex-1 inset-0 w-full h-full md:w-auto md:h-auto z-0 md:p-4"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        panOnScroll={true}
        panOnDrag={true}
        zoomOnScroll={true}
        zoomOnPinch={true}
        minZoom={0.1}
        maxZoom={4}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: false,
          style: { stroke: '#4B5563', strokeWidth: 2 },
        }}
        className="workflow-canvas w-full h-full"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#1F2937"
          className="bg-[#0B0F14]"
        />

        <Controls
          showZoom={true}
          showFitView={true}
          showInteractive={false}
          className="!bg-[#1a1f2e] !border-[#2d3548] !shadow-lg"
        />

        <MiniMap
          nodeColor="#374151"
          nodeStrokeWidth={3}
          nodeBorderRadius={8}
          maskColor="rgba(11, 15, 20, 0.8)"
          className="!bg-[#1a1f2e] !border-[#2d3548] !rounded-lg"
          style={{
            backgroundColor: '#1a1f2e',
          }}
        />

        {nodes.length === 0 && (
          <Panel position="top-center" className="mt-2 md:mt-8">
            <div className="text-center text-gray-500 pointer-events-none md:hidden">
              <p className="text-xs font-medium">Drag a node to start your workflow</p>
            </div>
            <div className="text-center text-gray-500 pointer-events-none hidden md:block">
              <p className="text-lg font-medium">Drag and drop nodes from the sidebar</p>
              <p className="text-sm mt-1 text-gray-600">to start building your workflow</p>
            </div>
          </Panel>
        )}
      </ReactFlow>

      <style jsx global>{`
        .workflow-canvas .react-flow__viewport {
          touch-action: none !important;
        }
        .workflow-canvas .react-flow__controls {
          background: #1a1f2e !important;
          border: 1px solid #2d3548 !important;
          border-radius: 8px !important;
        }
        
        .workflow-canvas .react-flow__controls-button {
          background: #1a1f2e !important;
          border-bottom: 1px solid #2d3548 !important;
          color: #9CA3AF !important;
          transition: all 0.2s ease !important;
        }
        
        .workflow-canvas .react-flow__controls-button:hover {
          background: #252d42 !important;
          color: #E5E7EB !important;
        }
        
        .workflow-canvas .react-flow__controls-button:last-child {
          border-bottom: none !important;
        }
        
        .workflow-canvas .react-flow__minimap {
          background: #1a1f2e !important;
          border: 1px solid #2d3548 !important;
        }
        
        .workflow-canvas .react-flow__edge-path {
          stroke: #4B5563 !important;
          stroke-width: 2px !important;
        }
        
        .workflow-canvas .react-flow__node {
          transition: transform 0.1s ease !important;
        }
        
        .workflow-canvas .react-flow__node.selected {
          box-shadow: 0 0 0 2px #6366F1 !important;
        }
        /* Mobile-only fixes to break out of parent width and handle safe-area */
        @media (max-width: 767px) {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            height: -webkit-fill-available !important;
            overflow: hidden !important;
            position: fixed !important;
            background: #0B0F14 !important;
          }
          .workflow-canvas-wrapper {
            position: fixed !important;
            left: 0 !important;
            right: 0 !important;
            top: 0 !important;
            bottom: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            height: -webkit-fill-available !important;
            max-width: none !important;
            margin: 0 !important;
            padding-top: 56px !important; /* Adjusted for h-14 TopBar */
            padding-bottom: env(safe-area-inset-bottom, 0px) !important;
            padding-left: env(safe-area-inset-left, 0px) !important;
            padding-right: env(safe-area-inset-right, 0px) !important;
            z-index: 0 !important;
            background: #0B0F14 !important;
          }
          .workflow-canvas {
            width: 100vw !important;
            height: calc(100% - 56px) !important;
            overflow: hidden !important;
            touch-action: none !important;
            pointer-events: auto !important;
          }
          .react-flow__controls {
            bottom: calc(20px + env(safe-area-inset-bottom, 0px)) !important;
            left: 20px !important;
          }
          .react-flow__minimap {
            bottom: calc(20px + env(safe-area-inset-bottom, 0px)) !important;
            right: 20px !important;
            display: none; /* Hide minimap on mobile for more space */
          }
        }
      `}</style>
    </div>
  );
}

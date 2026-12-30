import { useCallback, useMemo, useRef } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  ConnectionMode,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Box, StickyNote } from 'lucide-react';

import { ArchNode } from './ArchNode';
import { StickyNode } from './StickyNode';
import {
  CanvasActionsContext,
  type ArchNodeData,
  type CanvasNode,
  type StickyNodeData,
} from '../types/canvas';

const nodeTypes = {
  arch: ArchNode,
  sticky: StickyNode,
};

const INITIAL_NODES: CanvasNode[] = [
  {
    id: 'node-client',
    type: 'arch',
    position: { x: 120, y: 140 },
    data: { label: 'Client', tag: 'FRONTEND', variant: 'accent' },
  },
  {
    id: 'node-gateway',
    type: 'arch',
    position: { x: 390, y: 210 },
    data: { label: 'API Gateway', tag: 'SERVICE', variant: 'default' },
  },
  {
    id: 'node-events',
    type: 'arch',
    position: { x: 240, y: 390 },
    data: { label: 'Event Stream', tag: 'SYNC', variant: 'default' },
  },
  {
    id: 'node-db',
    type: 'arch',
    position: { x: 690, y: 340 },
    data: { label: 'Database', tag: 'STORAGE', variant: 'default' },
  },
  {
    id: 'note-1',
    type: 'sticky',
    position: { x: 660, y: 100 },
    data: {
      text: 'Offline edits must merge deterministically on reconnect.',
      color: '#fef3c7',
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  {
    id: 'e-client-gateway',
    source: 'node-client',
    sourceHandle: 'right',
    target: 'node-gateway',
    targetHandle: 'top',
  },
  {
    id: 'e-gateway-events',
    source: 'node-gateway',
    sourceHandle: 'bottom',
    target: 'node-events',
    targetHandle: 'right',
  },
  {
    id: 'e-gateway-db',
    source: 'node-gateway',
    sourceHandle: 'right',
    target: 'node-db',
    targetHandle: 'top',
  },
];

export function CanvasBoard() {
  const [nodes, setNodes, onNodesChange] = useNodesState<CanvasNode>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(INITIAL_EDGES);
  const spawnCount = useRef(0);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, id: crypto.randomUUID() }, eds));
    },
    [setEdges]
  );

  const updateNodeData = useCallback(
    (id: string, patch: Partial<ArchNodeData> | Partial<StickyNodeData>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id !== id) return node;
          return {
            ...node,
            data: { ...node.data, ...patch },
          } as CanvasNode;
        })
      );
    },
    [setNodes]
  );

  const deleteNode = useCallback(
    (id: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    },
    [setNodes, setEdges]
  );

  const addArchNode = () => {
    const offset = (spawnCount.current++ % 6) * 28;
    const newNode: CanvasNode = {
      id: `arch-${crypto.randomUUID().slice(0, 8)}`,
      type: 'arch',
      position: { x: 260 + offset, y: 180 + offset },
      data: { label: 'New Service', tag: 'BLOCK', variant: 'default' },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const addStickyNode = () => {
    const offset = (spawnCount.current++ % 6) * 28;
    const newNode: CanvasNode = {
      id: `sticky-${crypto.randomUUID().slice(0, 8)}`,
      type: 'sticky',
      position: { x: 320 + offset, y: 220 + offset },
      data: { text: '', color: '#fef3c7' },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const actions = useMemo(
    () => ({ updateNodeData, deleteNode }),
    [updateNodeData, deleteNode]
  );

  return (
    <div className="canvas-shell">
      <div className="toolbar">
        <span className="toolbar-title">Collab Canvas</span>
        <button type="button" className="toolbar-btn primary" onClick={addArchNode}>
          <Box size={15} />
          Add Block
        </button>
        <button type="button" className="toolbar-btn" onClick={addStickyNode}>
          <StickyNote size={15} />
          Add Sticky
        </button>
      </div>

      <CanvasActionsContext.Provider value={actions}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          connectionMode={ConnectionMode.Loose}
          defaultEdgeOptions={{
            style: { stroke: '#9ca3af', strokeWidth: 2 },
          }}
          fitView
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color="#d6d1c4" />
          <Controls />
          <MiniMap pannable zoomable />
        </ReactFlow>
      </CanvasActionsContext.Provider>
    </div>
  );
}
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Trash2 } from 'lucide-react';
import { useCanvasActions, type ArchFlowNode } from '../types/canvas';

export function ArchNode({ id, data, selected }: NodeProps<ArchFlowNode>) {
  const { updateNodeData, deleteNode } = useCanvasActions();

  const toggleVariant = () => {
    updateNodeData(id, {
      variant: data.variant === 'accent' ? 'default' : 'accent',
    });
  };

  return (
    <div
      className={`arch-node ${data.variant === 'accent' ? 'accent' : ''} ${
        selected ? 'selected' : ''
      }`}
    >
      <Handle type="source" position={Position.Top} id="top" />
      <Handle type="source" position={Position.Right} id="right" />
      <Handle type="source" position={Position.Bottom} id="bottom" />
      <Handle type="source" position={Position.Left} id="left" />

      <div className="arch-node-header">
        <span
          className="arch-tag nodrag"
          title="Click to toggle accent colour"
          onClick={toggleVariant}
          style={{ cursor: 'pointer' }}
        >
          {data.tag}
        </span>
        <button
          type="button"
          className="node-icon-btn nodrag"
          onClick={() => deleteNode(id)}
          aria-label="Delete node"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <input
        className="arch-input nodrag"
        value={data.label}
        onChange={(e) => updateNodeData(id, { label: e.target.value })}
        placeholder="Service name..."
      />
    </div>
  );
}
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Trash2 } from 'lucide-react';
import { useCanvasActions, type StickyFlowNode } from '../types/canvas';

const STICKY_COLORS = ['#fef3c7', '#fde68a', '#fce7f3', '#dbeafe', '#dcfce7'];

export function StickyNode({ id, data, selected }: NodeProps<StickyFlowNode>) {
  const { updateNodeData, deleteNode } = useCanvasActions();

  return (
    <div
      className={`sticky-node ${selected ? 'selected' : ''}`}
      style={{ backgroundColor: data.color }}
    >
      <Handle type="source" position={Position.Top} id="top" />
      <Handle type="source" position={Position.Right} id="right" />
      <Handle type="source" position={Position.Bottom} id="bottom" />
      <Handle type="source" position={Position.Left} id="left" />

      <div className="sticky-header">
        <div className="sticky-swatches nodrag">
          {STICKY_COLORS.map((swatch) => (
            <button
              key={swatch}
              type="button"
              className="swatch"
              style={{ backgroundColor: swatch }}
              onClick={() => updateNodeData(id, { color: swatch })}
              aria-label={`Set sticky colour ${swatch}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="node-icon-btn nodrag"
          onClick={() => deleteNode(id)}
          aria-label="Delete sticky note"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <textarea
        className="sticky-textarea nodrag"
        value={data.text}
        onChange={(e) => updateNodeData(id, { text: e.target.value })}
        placeholder="Write an idea or requirement..."
      />
    </div>
  );
}
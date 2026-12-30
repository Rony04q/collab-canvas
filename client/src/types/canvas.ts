import { createContext, useContext } from 'react';
import type { Node } from '@xyflow/react';

export type ArchNodeData = {
  label: string;
  tag: string;
  variant: 'default' | 'accent';
};

export type StickyNodeData = {
  text: string;
  color: string;
};

export type ArchFlowNode = Node<ArchNodeData, 'arch'>;
export type StickyFlowNode = Node<StickyNodeData, 'sticky'>;
export type CanvasNode = ArchFlowNode | StickyFlowNode;

export type CanvasActions = {
  updateNodeData: (id: string, patch: Partial<ArchNodeData> | Partial<StickyNodeData>) => void;
  deleteNode: (id: string) => void;
};

export const CanvasActionsContext = createContext<CanvasActions | null>(null);

export function useCanvasActions(): CanvasActions {
  const ctx = useContext(CanvasActionsContext);
  if (!ctx) {
    throw new Error('useCanvasActions must be used inside CanvasActionsContext.Provider');
  }
  return ctx;
}
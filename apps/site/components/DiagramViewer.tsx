"use client";

import React, { useMemo, useState, useCallback } from 'react';
import ReactFlow, { Node, Edge, MiniMap, Controls, Background } from 'reactflow';
import 'reactflow/dist/style.css';
import dagre from 'dagre';
import { Diagram } from '@meatyprompts/diagram-schema';
import CustomNode from './CustomNode';
import CustomEdge from './CustomEdge';

const nodeTypes = {
  custom: CustomNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

// Direction for the layout – left to right.
const layoutOptions = { rankdir: 'LR' };

/**
 * Compute positions for the nodes using dagre.  Without this the graph
 * collapses into the origin.  Dagre works in terms of abstract node
 * dimensions, so we assign a default size for each node.  Positions are
 * returned in the React Flow coordinate space.
 */
function useLayout(diagram: Diagram) {
  return useMemo(() => {
    const g = new dagre.graphlib.Graph();
    g.setGraph(layoutOptions);
    g.setDefaultEdgeLabel(() => ({}));

    const rfNodes: Node[] = diagram.nodes.map((n) => ({
      id: n.id,
      type: 'custom',
      data: { label: n.label, meta: n.meta },
      position: { x: 0, y: 0 },
    }));
    const rfEdges: Edge[] = diagram.edges.map((e) => {
      const isAsync = e.meta.mode === 'async';
      const isExternal = e.meta.boundary === 'external';
      return {
        id: e.id,
        type: 'custom',
        source: e.from,
        target: e.to,
        label: e.meta.data?.contract,
        animated: isAsync,
        style: {
          stroke: isExternal ? '#ef4444' : '#6b7280',
          strokeWidth: isExternal ? 3 : 2,
          strokeDasharray: isAsync ? '5 5' : undefined,
        },
      };
    });

    // Add nodes and edges to dagre graph with dummy sizes
    rfNodes.forEach((n) => {
      g.setNode(n.id, { width: 180, height: 60 });
    });
    rfEdges.forEach((e) => {
      g.setEdge(e.source, e.target);
    });
    dagre.layout(g);

    const positionedNodes = rfNodes.map((n) => {
      const nodeWithPos = g.node(n.id) as { x: number; y: number };
      return {
        ...n,
        position: {
          x: nodeWithPos.x,
          y: nodeWithPos.y,
        },
      };
    });
    return { nodes: positionedNodes, edges: rfEdges };
  }, [diagram]);
}

export interface DiagramViewerProps {
  diagram: Diagram;
}

/**
 * DiagramViewer renders a diagram using React Flow.  It takes the parsed
 * diagram JSON and converts it into nodes and edges understood by the
 * library.  A dagre layout is applied to position the nodes automatically.
 */
export default function DiagramViewer({ diagram }: DiagramViewerProps) {
  const { nodes, edges } = useLayout(diagram);

  return (
    <div className="h-[80vh] w-full border border-gray-300 rounded-lg shadow-lg bg-white">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll
        panOnScroll
        attributionPosition="bottom-left"
      >
        <Background gap={20} size={1} color="#f3f4f6" />
        <MiniMap
          nodeColor={(n: Node) => {
            switch ((n.data.meta?.domain as string) ?? '') {
              case 'frontend':
                return '#3b82f6';
              case 'api':
                return '#10b981';
              case 'worker':
                return '#8b5cf6';
              case 'data':
                return '#ef4444';
              case 'integrations':
                return '#f59e0b';
              case 'auth':
                return '#06b6d4';
              case 'secrets':
                return '#e11d48';
              default:
                return '#6b7280';
            }
          }}
          nodeStrokeWidth={2}
          maskColor="#f9fafb"
          className="bg-white border border-gray-200 rounded"
        />
        <Controls className="bg-white border border-gray-200 rounded shadow-md" />
      </ReactFlow>
    </div>
  );
}
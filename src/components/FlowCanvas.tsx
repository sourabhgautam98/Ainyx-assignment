import { useCallback, useMemo, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ServiceNodeCard } from './ServiceNodeCard';
import { useServices } from '@/hooks/useApplications';
import { useAppStore } from '@/stores/appStore';
import type { ServiceNode as ServiceNodeData } from '@/stores/appStore';

type NodeData = ServiceNodeData & { label: string; [key: string]: unknown };

const ServiceNode = ({ data, selected }: { data: NodeData; selected?: boolean }) => {
  return (
    <>
      <Handle type="target" position={Position.Left} className="!bg-primary !w-2 !h-2" />
      <ServiceNodeCard data={data} selected={selected} />
      <Handle type="source" position={Position.Right} className="!bg-primary !w-2 !h-2" />
    </>
  );
};

const nodeTypes = {
  service: ServiceNode,
};

const initialEdges: Edge[] = [];

export const FlowCanvas = () => {
  const { selectedAppId, selectedNodeId, setSelectedNode } = useAppStore();
  const { data: services, isLoading } = useServices(selectedAppId);

  const createNodes = useCallback((): Node[] => {
    if (!services) return [];
    
    const positions = [
      { x: 50, y: 50 },
      { x: 400, y: 150 },
      { x: 50, y: 350 },
      { x: 450, y: 400 },
    ];

    return services.map((service, index) => ({
      id: service.id,
      type: 'service',
      position: positions[index] || { x: index * 350, y: (index % 2) * 250 },
      data: { ...service, label: service.name } as NodeData,
      selected: service.id === selectedNodeId,
    }));
  }, [services, selectedNodeId]);

  const [nodes, setNodes, onNodesChange] = useNodesState(createNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  // Update nodes when services change
  useEffect(() => {
    if (services) {
      setNodes(createNodes());
    }
  }, [services, createNodes, setNodes]);

  if (isLoading) {
    return (
      <div className="flex-1 bg-canvas flex items-center justify-center">
        <span className="text-muted-foreground">Loading services...</span>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1}
          color="hsl(var(--canvas-dot))"
        />
        <Controls 
          className="!bg-node-bg !border-node-border !rounded-lg [&>button]:!bg-node-bg [&>button]:!border-node-border [&>button]:!text-foreground [&>button:hover]:!bg-muted"
        />
      </ReactFlow>
    </div>
  );
};

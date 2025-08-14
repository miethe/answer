import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

interface CustomNodeData {
  label: string;
  meta?: {
    domain?: string;
    boundary?: string;
    level?: string;
  };
}

const CustomNode: React.FC<NodeProps<CustomNodeData>> = ({ data }) => {
  const getDomainStyles = (domain?: string) => {
    switch (domain) {
      case 'frontend':
        return {
          borderColor: '#3b82f6',
          backgroundColor: '#dbeafe',
          color: '#1e40af',
        };
      case 'api':
        return {
          borderColor: '#10b981',
          backgroundColor: '#d1fae5',
          color: '#065f46',
        };
      case 'worker':
        return {
          borderColor: '#8b5cf6',
          backgroundColor: '#ede9fe',
          color: '#5b21b6',
        };
      case 'data':
        return {
          borderColor: '#ef4444',
          backgroundColor: '#fee2e2',
          color: '#991b1b',
        };
      case 'integrations':
        return {
          borderColor: '#f59e0b',
          backgroundColor: '#fef3c7',
          color: '#92400e',
        };
      case 'auth':
        return {
          borderColor: '#06b6d4',
          backgroundColor: '#cffafe',
          color: '#164e63',
        };
      case 'secrets':
        return {
          borderColor: '#e11d48',
          backgroundColor: '#fce7f3',
          color: '#9f1239',
        };
      default:
        return {
          borderColor: '#6b7280',
          backgroundColor: '#f9fafb',
          color: '#374151',
        };
    }
  };

  const isExternal = data.meta?.boundary === 'external';
  const domainStyles = getDomainStyles(data.meta?.domain);

  return (
    <div
      style={{
        padding: '12px 16px',
        borderRadius: '8px',
        border: `2px ${isExternal ? 'dashed' : 'solid'} ${domainStyles.borderColor}`,
        backgroundColor: domainStyles.backgroundColor,
        color: domainStyles.color,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        minWidth: '160px',
        textAlign: 'center',
        position: 'relative',
        fontWeight: '600',
        fontSize: '14px',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
      }}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ backgroundColor: '#9ca3af', border: '2px solid #6b7280' }}
      />
      <div style={{ lineHeight: '1.25' }}>
        {data.label}
      </div>
      {isExternal && (
        <div
          style={{
            position: 'absolute',
            top: '-4px',
            right: '-4px',
            width: '12px',
            height: '12px',
            backgroundColor: '#f59e0b',
            borderRadius: '50%',
            border: '2px solid white',
          }}
        />
      )}
      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ backgroundColor: '#9ca3af', border: '2px solid #6b7280' }}
      />
    </div>
  );
};

export default CustomNode;

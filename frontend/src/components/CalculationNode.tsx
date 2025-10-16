import React, { useState } from 'react';
import { Calculation } from '../types';
import { AddOperationForm } from './AddOperationForm';
import { useAuth } from '../context/AuthContext';

interface Props {
  calculation: Calculation;
  level?: number;
}

const getOperationSymbol = (operation: string): string => {
  switch (operation) {
    case 'START':
      return '=';
    case 'ADD':
      return '+';
    case 'SUBTRACT':
      return '-';
    case 'MULTIPLY':
      return '×';
    case 'DIVIDE':
      return '÷';
    default:
      return '?';
  }
};

export const CalculationNode: React.FC<Props> = ({ calculation, level = 0 }) => {
  const [showForm, setShowForm] = useState(false);
  const { isAuthenticated } = useAuth();

  // Use percentage-based padding for better responsiveness
  const paddingLeft = level > 0 ? `${Math.min(level * 3, 15)}%` : '0';

  return (
    <div style={{ ...styles.container, paddingLeft }}>
      <div style={styles.node}>
        <div style={styles.content}>
          <span style={styles.operation}>
            {calculation.operation === 'START' ? 'START' : getOperationSymbol(calculation.operation)}
          </span>
          <span style={styles.operand}>{calculation.operand}</span>
          <span style={styles.equals}>=</span>
          <span style={styles.result}>{calculation.result}</span>
          <span style={styles.user}>by {calculation.user.username}</span>
        </div>
        {isAuthenticated && !showForm && (
          <button onClick={() => setShowForm(true)} style={styles.replyButton}>
            Reply
          </button>
        )}
      </div>

      {showForm && (
        <AddOperationForm
          parentId={calculation.id}
          onCancel={() => setShowForm(false)}
        />
      )}

      {calculation.children &&
        calculation.children.map((child) => (
          <CalculationNode key={child.id} calculation={child} level={level + 1} />
        ))}
    </div>
  );
};

const styles = {
  container: {
    marginBottom: '0.5rem',
    transition: 'all 0.2s ease',
  },
  node: {
    backgroundColor: 'white',
    padding: '1rem',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap' as const,
    gap: '0.5rem',
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.1rem',
    flexWrap: 'wrap' as const,
    flex: '1',
    minWidth: '0',
  },
  operation: {
    fontWeight: 'bold' as const,
    color: '#007bff',
    minWidth: '60px',
    flexShrink: 0,
  },
  operand: {
    fontWeight: 'bold' as const,
    fontSize: '1.2rem',
    wordBreak: 'break-word' as const,
  },
  equals: {
    color: '#6c757d',
    flexShrink: 0,
  },
  result: {
    fontWeight: 'bold' as const,
    fontSize: '1.3rem',
    color: '#28a745',
    wordBreak: 'break-word' as const,
  },
  user: {
    fontSize: '0.85rem',
    color: '#6c757d',
    marginLeft: '1rem',
    flexShrink: 0,
  },
  replyButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    flexShrink: 0,
    whiteSpace: 'nowrap' as const,
  },
};

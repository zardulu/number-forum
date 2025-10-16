import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { calculationApi } from '../services/api';
import { CalculationNode } from './CalculationNode';
import { Calculation } from '../types';

export const CalculationTree: React.FC = () => {
  const { data: calculations, isLoading, error } = useQuery({
    queryKey: ['calculations'],
    queryFn: async () => {
      const response = await calculationApi.getAll();
      return response.data;
    },
    refetchInterval: 5000, // Auto-refresh every 5 seconds
  });

  const buildTree = (calcs: Calculation[]): Calculation[] => {
    const map = new Map<string, Calculation>();
    const roots: Calculation[] = [];

    calcs.forEach((calc) => {
      map.set(calc.id, { ...calc, children: [] });
    });

    calcs.forEach((calc) => {
      const node = map.get(calc.id)!;
      if (calc.parentId) {
        const parent = map.get(calc.parentId);
        if (parent) {
          parent.children = parent.children || [];
          parent.children.push(node);
        }
      } else {
        roots.push(node);
      }
    });

    return roots;
  };

  if (isLoading) {
    return <div style={styles.message}>Loading calculations...</div>;
  }

  if (error) {
    return <div style={styles.error}>Error loading calculations</div>;
  }

  const tree = calculations ? buildTree(calculations) : [];

  if (tree.length === 0) {
    return (
      <div style={styles.message}>
        No calculations yet. Start one above!
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {tree.map((calc) => (
        <CalculationNode key={calc.id} calculation={calc} />
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    overflowX: 'auto' as const,
    maxWidth: '100%',
  },
  message: {
    textAlign: 'center' as const,
    padding: '2rem',
    color: '#6c757d',
    fontSize: '1.1rem',
  },
  error: {
    textAlign: 'center' as const,
    padding: '2rem',
    color: 'red',
  },
};

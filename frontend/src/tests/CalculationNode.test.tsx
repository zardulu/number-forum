import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CalculationNode } from '../components/CalculationNode';
import { AuthProvider } from '../context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Calculation } from '../types';

const queryClient = new QueryClient();

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{component}</AuthProvider>
    </QueryClientProvider>
  );
};

describe('CalculationNode', () => {
  const mockCalculation: Calculation = {
    id: '1',
    userId: 'user1',
    user: { id: 'user1', username: 'testuser' },
    parentId: null,
    operation: 'START',
    operand: 10,
    result: 10,
    createdAt: new Date().toISOString(),
  };

  it('renders calculation details', () => {
    renderWithProviders(<CalculationNode calculation={mockCalculation} />);
    
    expect(screen.getByText('START')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('by testuser')).toBeInTheDocument();
  });

  it('displays correct operation symbols', () => {
    const addCalc: Calculation = {
      ...mockCalculation,
      operation: 'ADD',
      operand: 5,
      result: 15,
    };
    
    renderWithProviders(<CalculationNode calculation={addCalc} />);
    expect(screen.getByText('+')).toBeInTheDocument();
  });

  it('renders children recursively', () => {
    const calcWithChildren: Calculation = {
      ...mockCalculation,
      children: [
        {
          id: '2',
          userId: 'user2',
          user: { id: 'user2', username: 'user2' },
          parentId: '1',
          operation: 'ADD',
          operand: 5,
          result: 15,
          createdAt: new Date().toISOString(),
        },
      ],
    };
    
    renderWithProviders(<CalculationNode calculation={calcWithChildren} />);
    
    expect(screen.getByText('START')).toBeInTheDocument();
    expect(screen.getByText('+')).toBeInTheDocument();
  });
});

import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { calculationApi } from '../services/api';
import { Operation } from '../types';

interface Props {
  parentId: string;
  onCancel: () => void;
}

export const AddOperationForm: React.FC<Props> = ({ parentId, onCancel }) => {
  const [operation, setOperation] = useState<Operation>('ADD');
  const [operand, setOperand] = useState('');
  const [error, setError] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: { operation: Operation; operand: number }) =>
      calculationApi.create({ parentId, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calculations'] });
      onCancel();
    },
    onError: (err: any) => {
      setError(err.response?.data?.error || 'Failed to add operation');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(operand);
    if (isNaN(num)) {
      setError('Please enter a valid number');
      return;
    }
    mutation.mutate({ operation, operand: num });
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value as Operation)}
          style={styles.select}
        >
          <option value="ADD">+ Add</option>
          <option value="SUBTRACT">- Subtract</option>
          <option value="MULTIPLY">× Multiply</option>
          <option value="DIVIDE">÷ Divide</option>
        </select>
        <input
          type="number"
          step="any"
          value={operand}
          onChange={(e) => setOperand(e.target.value)}
          placeholder="Number"
          style={styles.input}
          required
        />
        <button type="submit" style={styles.submitButton} disabled={mutation.isPending}>
          {mutation.isPending ? '...' : 'Add'}
        </button>
        <button type="button" onClick={onCancel} style={styles.cancelButton}>
          Cancel
        </button>
      </form>
      {error && <div style={styles.error}>{error}</div>}
    </div>
  );
};

const styles = {
  container: {
    marginTop: '0.5rem',
    padding: '0.75rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px',
  },
  form: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap' as const,
  },
  select: {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  input: {
    flex: 1,
    minWidth: '100px',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  submitButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  cancelButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  error: {
    color: 'red',
    marginTop: '0.5rem',
    fontSize: '0.85rem',
  },
};

import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { calculationApi } from '../services/api';

export const CreateStartingNumber: React.FC = () => {
  const [operand, setOperand] = useState('');
  const [error, setError] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (operand: number) =>
      calculationApi.create({ operation: 'START', operand }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calculations'] });
      setOperand('');
      setError('');
    },
    onError: (err: any) => {
      setError(err.response?.data?.error || 'Failed to create');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(operand);
    if (isNaN(num)) {
      setError('Please enter a valid number');
      return;
    }
    mutation.mutate(num);
  };

  return (
    <div style={styles.container}>
      <h3>Start a New Calculation</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="number"
          step="any"
          value={operand}
          onChange={(e) => setOperand(e.target.value)}
          placeholder="Enter a starting number"
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button} disabled={mutation.isPending}>
          {mutation.isPending ? 'Creating...' : 'Create'}
        </button>
      </form>
      {error && <div style={styles.error}>{error}</div>}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    gap: '1rem',
  },
  input: {
    flex: 1,
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  button: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  error: {
    color: 'red',
    marginTop: '0.5rem',
    fontSize: '0.9rem',
  },
};

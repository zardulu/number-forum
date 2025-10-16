import React from 'react';
import { Header } from '../components/Header';
import { CreateStartingNumber } from '../components/CreateStartingNumber';
import { CalculationTree } from '../components/CalculationTree';
import { useAuth } from '../context/AuthContext';

export const CalculationsPage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <Header />
      <div style={styles.container}>
        {isAuthenticated && <CreateStartingNumber />}
        <CalculationTree />
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    width: '100%',
    boxSizing: 'border-box' as const,
  },
};

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { LoginForm } from '../components/LoginForm';
import { AuthProvider } from '../context/AuthContext';
import * as api from '../services/api';

vi.mock('../services/api');

const renderWithAuth = (component: React.ReactElement) => {
  return render(<AuthProvider>{component}</AuthProvider>);
};

describe('LoginForm', () => {
  it('renders login form by default', () => {
    renderWithAuth(<LoginForm />);
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('toggles between login and register', () => {
    renderWithAuth(<LoginForm />);
    
    const toggleButton = screen.getByText("Don't have an account? Register");
    fireEvent.click(toggleButton);
    
    expect(screen.getByText('Register')).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    renderWithAuth(<LoginForm />);
    
    const submitButton = screen.getByText('Login');
    fireEvent.click(submitButton);
    
    // HTML5 validation should prevent submission
    expect(screen.getByLabelText('Username:')).toBeInvalid();
  });

  it('handles login submission', async () => {
    const mockLogin = vi.fn().mockResolvedValue({
      data: {
        token: 'test-token',
        user: { id: '1', username: 'testuser' },
      },
    });
    
    vi.spyOn(api.authApi, 'login').mockImplementation(mockLogin);
    
    renderWithAuth(<LoginForm />);
    
    fireEvent.change(screen.getByLabelText('Username:'), {
      target: { value: 'testuser' },
    });
    fireEvent.change(screen.getByLabelText('Password:'), {
      target: { value: 'password123' },
    });
    
    fireEvent.click(screen.getByText('Login'));
    
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('testuser', 'password123');
    });
  });
});

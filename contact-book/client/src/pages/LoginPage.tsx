import { useState } from 'react';
import { Button, TextField, Paper, Alert } from '@mui/material';
import { authApi, setToken } from '../api';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setError('');
      setLoading(true);

      if (mode === 'register') {
        await authApi.register(email, password);
      }

      const { data } = await authApi.login(email, password);
      setToken(data.token);
      onLogin();
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Paper className="p-8 w-full max-w-md shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Contact Book</h1>
        <h2 className="text-xl font-semibold mb-4 text-center">
          {mode === 'login' ? 'Login' : 'Register'}
        </h2>

        {error && <Alert severity="error" className="mb-4">{error}</Alert>}

        <div className="flex flex-col gap-4">
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
          <Button
            fullWidth
            variant="contained"
            onClick={submit}
            disabled={loading}
            size="large"
          >
            {loading ? 'Loading...' : mode === 'login' ? 'Login' : 'Create Account'}
          </Button>
          <Button
            fullWidth
            variant="text"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setError('');
            }}
            disabled={loading}
          >
            {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
          </Button>
        </div>

        <p className="text-sm text-gray-500 mt-6 text-center">
          Demo credentials: demo@example.com / password
        </p>
      </Paper>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useApi } from './useApi';

interface AuthState {
  user: any;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({ user: null, loading: true, error: null });
  const api = useApi();
  const history = useHistory();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await api.get('/api/users/me');
        setAuthState({ user, loading: false, error: null });
      } catch (error) {
        setAuthState({ user: null, loading: false, error: error.message });
      }
    };
    fetchUser();
  }, [api]);

  const login = async (credentials: { email: string; password: string }) => {
    try {
      setAuthState((prev) => ({ ...prev, loading: true }));
      const user = await api.post('/api/auth/login', credentials);
      setAuthState({ user, loading: false, error: null });
      history.push('/dashboard');
    } catch (error) {
      setAuthState({ user: null, loading: false, error: error.message });
    }
  };

  const logout = () => {
    api.post('/api/auth/logout');
    setAuthState({ user: null, loading: false, error: null });
    history.push('/login');
  };

  return { ...authState, login, logout };
};
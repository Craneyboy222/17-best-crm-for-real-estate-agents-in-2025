import { useState } from 'react';
import axios from 'axios';
import { useLocalStorage } from './useLocalStorage';

interface AuthState {
  user: any;
  token: string | null;
  error: string | null;
  loading: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    error: null,
    loading: false
  });

  const [storedToken, setStoredToken] = useLocalStorage('authToken', null);

  const login = async (email: string, password: string) => {
    setAuthState({ ...authState, loading: true });
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      setAuthState({
        user: response.data.user,
        token: response.data.token,
        error: null,
        loading: false
      });
      setStoredToken(response.data.token);
    } catch (error: any) {
      setAuthState({ ...authState, error: error.message, loading: false });
    }
  };

  const logout = () => {
    setAuthState({ user: null, token: null, error: null, loading: false });
    setStoredToken(null);
  };

  return {
    ...authState,
    login,
    logout
  };
};
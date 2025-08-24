import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const history = useHistory();

  useEffect(() => {
    axios.get('/api/users/me')
      .then(response => setUser(response.data))
      .catch(error => setError(error))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      setUser(response.data);
      history.push('/dashboard');
    } catch (error) {
      setError(error);
    }
  };

  const logout = async () => {
    await axios.post('/api/auth/logout');
    setUser(null);
    history.push('/');
  };

  return { user, loading, error, login, logout };
};
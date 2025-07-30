import { RepositoryFactory } from '@shared/di/RepositoryFactory';
import { useState } from 'react';

const authRepo = RepositoryFactory.getAuthRepository();

const useLoginViewModel = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const login = async () => {
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const result = await authRepo.login(username, password);
      if (result) {
        setSuccess(true);
      } else {
        setError('Invalid credentials');
      }
    } catch (e) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return {
    username,
    password,
    isLoading,
    error,
    success,
    login,
    setUsername,
    setPassword,
  };
};

export default useLoginViewModel;
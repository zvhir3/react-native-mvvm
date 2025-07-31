import { useEffect, useState } from 'react';
import { AuthStorage } from '@shared/helpers/AuthStorage';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const user = await AuthStorage.getUser();
      setIsLoggedIn(!!user);
      setTimeout(() => setIsLoading(false), 1200);
    };
    checkAuth();
  }, []);

  return { isLoading, isLoggedIn };
};
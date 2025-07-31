import { useEffect, useState } from 'react';
import { AuthStorage } from '@shared/helpers/AuthStorage';
import { AppConfig } from '@shared/config/app_config';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const user = await AuthStorage.getUser();
      setIsLoggedIn(!!user);
      setTimeout(() => setIsLoading(false), AppConfig.SPLASH_DURATION);
    };
    checkAuth();
  }, []);

  return { isLoading, isLoggedIn };
};
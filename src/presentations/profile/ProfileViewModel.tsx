// src/presentations/profile/ProfileViewModel.ts
import { UserModel } from '@domain/models/UserModel';
import { RepositoryFactory } from '@shared/di/RepositoryFactory';
import { AuthStorage } from '@shared/helpers/AuthStorage';
import { useEffect, useState } from 'react';

const profileRepo = RepositoryFactory.getProfileRepository();

const useProfileViewModel = () => {
  const [profile, setProfile] = useState<UserModel | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadProfile = async () => {
    setLoading(true);
    try {
      const user = await AuthStorage.getUser();
      if (!user) throw new Error('No user in session');
      const result = await profileRepo.getProfile(user.id);
      setProfile(result);
    } catch (e) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  return {
    profile,
    loading,
    error,
    loadProfile,
  };
};

export default useProfileViewModel;

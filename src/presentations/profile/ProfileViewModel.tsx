// src/presentations/profile/ProfileViewModel.ts
import { UserModel } from '@domain/models/UserModel';
import { RepositoryFactory } from '@shared/di/RepositoryFactory';
import { useEffect, useState } from 'react';

const profileRepo = RepositoryFactory.getProfileRepository();

const useProfileViewModel = () => {
  const [profile, setProfile] = useState<UserModel | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadProfile = async (id: string) => {
    setLoading(true);
    setError('');
    try {
      const result = await profileRepo.getProfile(id);
      setProfile(result);
    } catch (e) {
      console.error('Profile load error', e);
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

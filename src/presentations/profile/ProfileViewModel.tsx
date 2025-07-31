// src/presentations/profile/ProfileViewModel.ts
import { UserModel } from '@domain/models/UserModel';
import { RepositoryFactory } from '@shared/di/RepositoryFactory';
import { AuthStorage } from '@shared/helpers/AuthStorage';
import { useState } from 'react';

const profileRepo = RepositoryFactory.getProfileRepository();

const useProfileViewModel = () => {
  const [profile, setProfile] = useState<UserModel | null>(null);

  const loadProfile = async () => {
    try {
      const user = await AuthStorage.getUser();
      if (!user) return;
      const result = await profileRepo.getProfile(user.id);
      setProfile(result);
    } catch {
      console.log('Error fetching profile')
    }
  };

  const logout = async () => {
    await AuthStorage.removeUser();
  };

  return {
    profile,
    loadProfile,
    logout,
  };
};

export default useProfileViewModel;

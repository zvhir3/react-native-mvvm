// src/presentations/profile/ProfileScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import useProfileViewModel from './ProfileViewModel';
import { AuthStorage } from '@shared/helpers/AuthStorage';

export default function ProfileScreen() {
  const { profile, loading, error, loadProfile } = useProfileViewModel();

  useEffect(() => {
    AuthStorage.getUser().then((user) => {
      if (user) loadProfile(user.id);
    });
  }, []);

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text>{error}</Text>;

  return (
    <View>
      <Text>Name: {profile?.name}</Text>
      <Text>Email: {profile?.email}</Text>
      <Text>Phone: {profile?.phone}</Text>
    </View>
  );
}

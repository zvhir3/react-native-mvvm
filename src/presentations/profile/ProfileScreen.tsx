// src/presentations/profile/ProfileScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import useProfileViewModel from './ProfileViewModel';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@shared/types/routes';
import { Routes } from '@shared/enums/routes';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, Routes.Login>>();
  const {
    profile,
    loadProfile,
    logout
  } = useProfileViewModel();

  useEffect(() => {
    loadProfile()
  }, []);

  const handleLogout = async () => {
    await logout();
    navigation.replace(Routes.Login);
  };

  return (
    <View>
      <Text>Name: {profile?.name}</Text>
      <Text>Email: {profile?.email}</Text>
      <Text>Phone: {profile?.phone}</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

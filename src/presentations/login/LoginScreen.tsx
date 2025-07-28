import React from 'react';
import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../shared/types/routes';
import { Routes } from '../../shared/enums/routes';

export default function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, Routes.Login>>();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Login Screen</Text>
      <Button title="Login (Go to Root)" onPress={() => navigation.replace(Routes.Root)} />
      <Button title="Go to Register" onPress={() => navigation.replace(Routes.Register)} />
    </View>
  );
}

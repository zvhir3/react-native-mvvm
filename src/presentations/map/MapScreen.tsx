import React from 'react';
import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@shared/types/routes';
import { Routes } from '@shared/enums/routes';

export default function MapScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, Routes.Map>>();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Map Screen</Text>
    </View>
  );
}

import React from 'react';
import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Routes } from '@shared/enums/routes';
import { RootStackParamList } from '@shared/types/routes';

export default function ProductScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, Routes.Products>>();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Products Screen</Text>
    </View>
  );
}

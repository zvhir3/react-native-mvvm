import { View, Text } from 'react-native';
import React from 'react';
import splashStyles from './SplashStyle';

export default function SplashScreen() {
  return (
    <View style={splashStyles.container}>
      <Text style={splashStyles.title}>🚀 Astra</Text>
    </View>
  );
}

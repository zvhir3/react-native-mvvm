import React, { useEffect } from 'react';
import { View, Text, Button, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@shared/types/routes';
import { Routes } from '@shared/enums/routes';
import useLoginViewModel from '@screens/auth/login/LoginViewModel';
import loginStyles from '@screens/auth/login/LoginStyle';

export default function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, Routes.Login>>();
  const {
    username,
    password,
    isLoading,
    error,
    success,
    login,
    setUsername,
    setPassword,
  } = useLoginViewModel();

  useEffect(() => {
    if (success) {
      navigation.replace(Routes.Root);
    }
  }, [success]);

  return (
    <View style={loginStyles.container}>
      <Text style={loginStyles.title}>Login Screen</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={loginStyles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={loginStyles.input}
      />

      {error ? <Text style={loginStyles.error}>{error}</Text> : null}

      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Login" onPress={login} />
      )}

      <Button
        title="Go to Register"
        onPress={() => navigation.replace(Routes.Register)}
        disabled={isLoading}
      />
    </View>
  );
}

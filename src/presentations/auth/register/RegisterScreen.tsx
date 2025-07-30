import React, { useEffect } from 'react';
import { View, Text, Button, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import useRegisterViewModel from '@screens/auth/register/RegisterViewModel';
import registerStyles from '@screens/auth/register/RegisterStyle';
import { RootStackParamList } from '@shared/types/routes';
import { Routes } from '@shared/enums/routes';

export default function RegisterScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, Routes.Register>>();
  const {
    username,
    email,
    phone,
    password,
    confirmPassword,
    loading,
    error,
    success,
    register,
    setUsername,
    setEmail,
    setPhone,
    setPassword,
    setConfirmPassword,
  } = useRegisterViewModel();

  useEffect(() => {
    if (success) {
      navigation.replace(Routes.Root);
    }
  }, [success]);

  return (
    <View style={registerStyles.container}>
      <Text style={registerStyles.title}>Register Screen</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={registerStyles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={registerStyles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        style={registerStyles.input}
        keyboardType="phone-pad"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={registerStyles.input}
      />
      <TextInput
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        style={registerStyles.input}
      />

      {error ? <Text style={registerStyles.error}>{error}</Text> : null}

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Register" onPress={register} />
      )}

      <Button
        title="Go to Login"
        onPress={() => navigation.replace(Routes.Login)}
        disabled={loading}
      />
    </View>
  );
}

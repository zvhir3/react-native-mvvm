import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import LoginScreen from '@screens/auth/login/LoginScreen';
import RegisterScreen from '@screens/auth/register/RegisterScreen';
import RootScreen from '@screens/root/RootScreen';
import SplashScreen from '@screens/splash/SplashScreen';
import { useAuth } from '@shared/hooks/useAuth';

const Stack = createNativeStackNavigator();

export default function App() {
  const theme = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;
  const { isLoading, isLoggedIn } = useAuth();

  if (isLoading) return <SplashScreen />;

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <Stack.Screen name="Root" component={RootScreen} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
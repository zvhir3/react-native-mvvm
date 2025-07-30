import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { useEffect, useState } from 'react';
import { UserModel } from '@domain/models/UserModel';
import LoginScreen from '@screens/auth/login/LoginScreen';
import RegisterScreen from '@screens/auth/register/RegisterScreen';
import RootScreen from '@screens/root/RootScreen';
import { AuthStorage } from '@shared/helpers/AuthStorage';

const Stack = createNativeStackNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = isDarkMode ? DarkTheme : DefaultTheme;

  const [initialRoute, setInitialRoute] = useState<string>();

  useEffect(() => {
    (async () => {
      const user: UserModel | null = await AuthStorage.getUser();
      setInitialRoute(user ? 'Root' : 'Login');
    })();
  }, []);

  if (!initialRoute) return null; 

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Root" component={RootScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;

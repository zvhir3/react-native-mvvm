// src/shared/storage/AuthStorage.ts
import { User } from "@domain/models/User";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "user";

export const AuthStorage = {
  storeUser: async (user: User) => {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getUser: async (): Promise<User | null> => {
    const stored = await AsyncStorage.getItem(USER_KEY);
    return stored ? (JSON.parse(stored) as User) : null;
  },

  removeUser: async () => {
    await AsyncStorage.removeItem(USER_KEY);
  },
};

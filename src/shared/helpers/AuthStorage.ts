// src/shared/storage/AuthStorage.ts
import { UserModel } from "@domain/models/UserModel";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "user";

export const AuthStorage = {
  storeUser: async (user: UserModel) => {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getUser: async (): Promise<UserModel | null> => {
    const stored = await AsyncStorage.getItem(USER_KEY);
    return stored ? (JSON.parse(stored) as UserModel) : null;
  },

  removeUser: async () => {
    await AsyncStorage.removeItem(USER_KEY);
  },
};

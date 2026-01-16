import AsyncStorage from "@react-native-async-storage/async-storage";
import { ENVIRONMENT, KEY_ID } from "../utils/env";

const AUTH_KEY = "@auth/token";
const PHONE_KEY = "@auth/phone";
const ENVIRONMENT_KEY = "@auth/environment";
const KEY_ID_KEY = "@auth/keyid";

export const getToken = async (currentPhone: string): Promise<string | null> => {
  try {
    const [savedPhone, savedEnvironment, savedToken, savedKeyId] = await Promise.all([
      AsyncStorage.getItem(PHONE_KEY),
      AsyncStorage.getItem(ENVIRONMENT_KEY),
      AsyncStorage.getItem(AUTH_KEY),
      AsyncStorage.getItem(KEY_ID_KEY),
    ]);
    if (
      savedPhone !== currentPhone ||
      savedEnvironment !== ENVIRONMENT ||
      savedKeyId !== KEY_ID
    ) {
      await Promise.all([
        AsyncStorage.removeItem(PHONE_KEY),
        AsyncStorage.removeItem(ENVIRONMENT_KEY),
        AsyncStorage.removeItem(AUTH_KEY),
        AsyncStorage.removeItem(KEY_ID_KEY),
      ]);

      return null;
    }

    return savedToken;
  } catch (error) {
    return null;
  }
};

export const setToken = async (token: string, phone: string): Promise<boolean> => {
  try {
    await Promise.all([
      AsyncStorage.setItem(AUTH_KEY, token),
      AsyncStorage.setItem(PHONE_KEY, phone),
      AsyncStorage.setItem(ENVIRONMENT_KEY, ENVIRONMENT || ""),
      AsyncStorage.setItem(KEY_ID_KEY, KEY_ID || ""),
    ]);
    return true;
  } catch {
    return false;
  }
};

export const removeToken = async (): Promise<boolean> => {
  try {
    await Promise.all([
      AsyncStorage.removeItem(PHONE_KEY),
      AsyncStorage.removeItem(AUTH_KEY),
      AsyncStorage.removeItem(KEY_ID_KEY),
      AsyncStorage.removeItem(ENVIRONMENT_KEY),
    ]);
    return true;
  } catch {
    return false;
  }
};

export const getSavedToken = async () => {
  try {
    const token = await AsyncStorage.getItem(AUTH_KEY);
    if(token) return token;
    return null;
  } catch (error) {
    return null;
  }
}
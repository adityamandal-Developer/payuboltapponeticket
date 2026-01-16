import { StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { createNativeStackNavigator, NativeStackScreenProps, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import UnAuthStack from './UnAuthStack';
import AuthStack from './AuthStack';
import AuthGuard from '../components/authGuard/AuthGuard';
import useForceUpdate from '../hooks/useForceUpdate';
import OfflineStack from './OfflineStack';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

const Stack = createNativeStackNavigator();

export enum BaseScreens {
  UnAuthStack = 'UnAuthStack',
  AuthStack = 'AuthStack',
  OfflineStack = 'OfflineStack',
}

export type BaseScreenParams = {
  [BaseScreens.UnAuthStack]: undefined;
  [BaseScreens.AuthStack]: undefined;
  [BaseScreens.OfflineStack]: undefined;
}

export type BaseScreenProps<RouteName extends keyof BaseScreenParams = BaseScreens> =
  NativeStackScreenProps<BaseScreenParams, RouteName>;
export type BaseStackNavigationProp<RouteName extends keyof BaseScreenParams = BaseScreens> =
  NativeStackNavigationProp<BaseScreenParams, RouteName>;
export type BaseStackRouteProp<RouteName extends keyof BaseScreenParams = BaseScreens> =
  RouteProp<BaseScreenParams, RouteName>;
const BaseStack = () => {
  const { ForceUpdatePopup } = useForceUpdate();

  const { reset } = useNavigation<BaseStackNavigationProp>();

  async function checkConnectionQuality(timeoutMs = 7000): Promise<'good' | 'weak' | 'offline'> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const start = Date.now();
      const res = await fetch('https://www.google.com/generate_204', {
        method: 'GET',
        signal: controller.signal,
      });
      clearTimeout(timeout);

      console.log("res", res);

      if (!res.ok) return 'offline';

      const latency = Date.now() - start;

      if (latency > 2500) return 'weak';
      return 'good';
    } catch (err) {
      console.log("err", err);
      clearTimeout(timeout);
      return 'offline';
    }
  }


  const handle = async (state: NetInfoState) => {
    const { isConnected, isInternetReachable, type, details } = state;

    if (!isConnected || isInternetReachable === false) {
      reset({ index: 0, routes: [{ name: BaseScreens.OfflineStack }] });
      return;
    }

    // optional: mark 2G as weak
    if (type === 'cellular' && details?.cellularGeneration === '2g') {
      reset({ index: 0, routes: [{ name: BaseScreens.OfflineStack }] });
      return;
    }

    // check actual quality with ping
    const quality = await checkConnectionQuality();
    console.log("quality", quality, isConnected, isInternetReachable, type, details)
    if (quality === 'offline') {
      reset({ index: 0, routes: [{ name: BaseScreens.OfflineStack }] });
    } else {
      reset({ index: 0, routes: [{ name: BaseScreens.AuthStack }] });
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(handle);
    return () => unsubscribe();
  }, []);


  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator
        initialRouteName={BaseScreens.AuthStack}
        screenOptions={{ presentation: 'transparentModal', animation: 'fade' }}
      >
        <Stack.Screen name={BaseScreens.AuthStack} options={{ headerShown: false }}>
          {() => (
            <AuthGuard>
              <AuthStack />
            </AuthGuard>
          )}
        </Stack.Screen>

        <Stack.Screen
          name={BaseScreens.UnAuthStack}
          options={{ headerShown: false }}
          component={UnAuthStack}
        />

        <Stack.Screen
          name={BaseScreens.OfflineStack}
          options={{ headerShown: false }}
          component={OfflineStack}
        />
      </Stack.Navigator>

      <ForceUpdatePopup />
    </View>
  );
};

export default BaseStack;

const styles = StyleSheet.create({});

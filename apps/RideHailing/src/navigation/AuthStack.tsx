import { RouteProp } from '@react-navigation/native';
import { createStackNavigator, StackNavigationProp, StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { LocationSelectionProvider } from '../context/LocationSelectionContext';
import { RideStatusProvider } from '../context/RideStatusContext';
import LocationSelectionScreen from '../screens/LocationSelection/LocationSelectionScreen';
import RideSelectionScreen from '../screens/RideSelection/RideSelectionScreen';
import { useActiveOrder } from '../services/ride/activeOrder/hooks';
import { GetRideProvidersApiResponse } from '../services/ride/providers/types';
import RideStack from './RideStack';

const Stack = createStackNavigator();

export enum AuthScreens {
    LocationSelectionScreen = 'LocationSelectionScreen',
    RideSelectionScreen = 'RideSelectionScreen',
    RideStack = 'RideStack',
}

export type AuthScreenParams = {
    [AuthScreens.LocationSelectionScreen]: undefined;
    [AuthScreens.RideSelectionScreen]: GetRideProvidersApiResponse['result'];
    [AuthScreens.RideStack]: {
        orderId: string;
    };
}

export type AuthScreenProps<RouteName extends keyof AuthScreenParams = AuthScreens> = StackScreenProps<AuthScreenParams, RouteName>;
export type AuthStackNavigationProp<RouteName extends keyof AuthScreenParams = AuthScreens> = StackNavigationProp<AuthScreenParams, RouteName>;
export type AuthStackRouteProp<RouteName extends keyof AuthScreenParams = AuthScreens> = RouteProp<AuthScreenParams, RouteName>;


const AuthStack = () => {

    const { loading, orderId } = useActiveOrder();


    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const initialRoute = orderId
        ? AuthScreens.RideStack
        : AuthScreens.LocationSelectionScreen;
    return (
        <Stack.Navigator initialRouteName={initialRoute}>
            <Stack.Screen name={AuthScreens.LocationSelectionScreen} options={{ headerShown: false }} >
                {() => (
                    <LocationSelectionProvider>
                        <LocationSelectionScreen />
                    </LocationSelectionProvider>
                )}
            </Stack.Screen>
            <Stack.Screen name={AuthScreens.RideSelectionScreen} options={{ headerShown: false }} component={RideSelectionScreen} />
            <Stack.Screen name={AuthScreens.RideStack} options={{ headerShown: false }} initialParams={{ orderId }}>
                {() => (
                    <RideStatusProvider>
                        <RideStack />
                    </RideStatusProvider>
                )}
            </Stack.Screen>
        </Stack.Navigator>
    )
}

export default AuthStack;
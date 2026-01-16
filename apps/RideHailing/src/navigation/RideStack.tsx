import { RouteProp, useRoute } from '@react-navigation/native';
import { createStackNavigator, StackNavigationProp, StackScreenProps } from '@react-navigation/stack';
import React from 'react'
import LocationDetailScreen from '../screens/LocationDetails/LocationDetailScreen';
import { useRideStatusContext } from '../context/RideStatusContext';
import { AuthScreens, AuthStackRouteProp } from './AuthStack';
import RideConfirmedScreen from '../screens/RideConfirmed/RideConfirmedScreen';
import { ActivityIndicator, View } from 'react-native';

const Stack = createStackNavigator();

export enum RideScreens {
    LocationDetailScreen = 'LocationDetailScreen',
    RideConfirmedScreen = 'RideConfirmedScreen',
}

export type RideScreenParams = {
    [RideScreens.LocationDetailScreen]: {
        orderId: string;
    };
    [RideScreens.RideConfirmedScreen]: {
        orderId: string;
    };
}

export type RideScreenProps<RouteName extends keyof RideScreenParams = RideScreens> = StackScreenProps<RideScreenParams, RouteName>;
export type RideStackNavigationProp<RouteName extends keyof RideScreenParams = RideScreens> = StackNavigationProp<RideScreenParams, RouteName>;
export type RideStackRouteProp<RouteName extends keyof RideScreenParams = RideScreens> = RouteProp<RideScreenParams, RouteName>;


const RideStack = () => {
    const { params: { orderId } } = useRoute<AuthStackRouteProp<AuthScreens.RideStack>>();
    const { rideStatus, isLoading } = useRideStatusContext();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        )
    }

    const condition = rideStatus?.result?.driverDetail?.person?.name || rideStatus?.result?.driverDetail?.contact?.phone

    const initialRouteName = condition ? RideScreens.RideConfirmedScreen : RideScreens.LocationDetailScreen;

    return (
        <Stack.Navigator initialRouteName={initialRouteName}>
            <Stack.Screen name={RideScreens.LocationDetailScreen} options={{ headerShown: false }} component={LocationDetailScreen} initialParams={{ orderId }} />
            <Stack.Screen name={RideScreens.RideConfirmedScreen} options={{ headerShown: false }} component={RideConfirmedScreen} initialParams={{ orderId }} />
        </Stack.Navigator>
    )
}

export default RideStack
import React from 'react'
import { createNativeStackNavigator, NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { RideApp } from '../../apps/RideHailing/src';
import { useFetchLoggedInUser } from '../../services/apis/auth/hooks';
import FullScreenLoader from '../../components/common/Loaders/FullScreenLoader';
import MyRidesScreen from '../../apps/RideHailing/screens/MyRidesScreen';
import RideDetailsScreen from '../../apps/RideHailing/screens/RideDetailsScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RideTabs from './RideHailingBottomTabs';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export enum RideScreens {
    RideTabs = "RideTabs",
    RideOrderDetailsScreen = "RideOrderDetailsScreen"
}

export type RideScreenParams = {
    [RideScreens.RideTabs]: undefined;
    [RideScreens.RideOrderDetailsScreen]: { orderId: string };
}

export type RideScreenProps<RouteName extends keyof RideScreenParams = RideScreens> = NativeStackScreenProps<RideScreenParams, RouteName>;
export type RideStackNavigationProp<RouteName extends keyof RideScreenParams = RideScreens> = NativeStackNavigationProp<RideScreenParams, RouteName>;
export type RideStackRouteProp<RouteName extends keyof RideScreenParams = RideScreens> = RouteProp<RideScreenParams, RouteName>;


const RideHailingStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name={RideScreens.RideTabs} options={{ headerShown: false }} component={RideTabs} />
            <Stack.Screen name={RideScreens.RideOrderDetailsScreen} options={{ headerShown: false }} component={RideDetailsScreen} />
        </Stack.Navigator>
    )
}

export default RideHailingStack;
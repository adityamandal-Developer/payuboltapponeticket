import React from 'react'
import { createNativeStackNavigator, NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import HistoryScreen from '../screens/metro/HistoryScreen';
import TicketDetailsScreen from '../screens/metro/TicketDetailsScreen';

const Stack = createNativeStackNavigator();

export enum OfflineScreens {
    History = "History",
    TicketDetails = "TicketDetails",
}

export type OfflineScreenParams = {
    [OfflineScreens.History]: {isOffline: boolean};
    [OfflineScreens.TicketDetails]: { transaction_id: string; isOffline: boolean; };
}

export type OfflineScreenProps<RouteName extends keyof OfflineScreenParams = OfflineScreens> = NativeStackScreenProps<OfflineScreenParams, RouteName>;
export type OfflineStackNavigationProp<RouteName extends keyof OfflineScreenParams = OfflineScreens> = NativeStackNavigationProp<OfflineScreenParams, RouteName>;
export type OfflineStackRouteProp<RouteName extends keyof OfflineScreenParams = OfflineScreens> = RouteProp<OfflineScreenParams, RouteName>;


const OfflineStack = () => {
    return (
        <Stack.Navigator initialRouteName= {OfflineScreens.History}>
            <Stack.Screen name={OfflineScreens.History} options={{ headerShown: false }} component={HistoryScreen} initialParams={{isOffline: true}} />
            <Stack.Screen name={OfflineScreens.TicketDetails} options={{ headerShown: false }} component={TicketDetailsScreen} />
        </Stack.Navigator>
    )
}

export default OfflineStack;
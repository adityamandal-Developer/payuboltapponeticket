import React from 'react'
import { createNativeStackNavigator, NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import HistoryScreen from '../../screens/metro/HistoryScreen';
import TicketDetailsScreen from '../../screens/metro/TicketDetailsScreen';

const Stack = createNativeStackNavigator();

export enum HistoryScreens {
    History = "History",
    TicketDetails = "TicketDetails",
}

export type HistoryScreenParams = {
    [HistoryScreens.History]: undefined;
    [HistoryScreens.TicketDetails]: { transaction_id: string; };
}

export type HistoryScreenProps<RouteName extends keyof HistoryScreenParams = HistoryScreens> = NativeStackScreenProps<HistoryScreenParams, RouteName>;
export type HistoryStackNavigationProp<RouteName extends keyof HistoryScreenParams = HistoryScreens> = NativeStackNavigationProp<HistoryScreenParams, RouteName>;
export type HistoryStackRouteProp<RouteName extends keyof HistoryScreenParams = HistoryScreens> = RouteProp<HistoryScreenParams, RouteName>;


const HistoryStack = () => {
    return (
        <Stack.Navigator initialRouteName={HistoryScreens.History}>
            <Stack.Screen name={HistoryScreens.History} options={{ headerShown: false }} component={HistoryScreen} />
            <Stack.Screen name={HistoryScreens.TicketDetails} options={{ headerShown: false }} component={TicketDetailsScreen} />
        </Stack.Navigator>
    )
}

export default HistoryStack;
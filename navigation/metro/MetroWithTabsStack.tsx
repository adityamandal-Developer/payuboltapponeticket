import React from 'react'
import { createNativeStackNavigator, NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import TicketDetailsScreen from '../../screens/metro/TicketDetailsScreen';
import SelectStationsScreen from '../../screens/metro/SelectStations/SelectStations';
// import SelectStationsScreen from '../../screens/metro/SelectStationsScreen';
import { SelectedStationsProvider } from '../../screens/metro/SelectStations/SelectStationContext';

const Stack = createNativeStackNavigator();

export enum MetroWithTabsScreens {
    SelectStations = "SelectStations",
    TicketDetails = "TicketDetails"
}

export type MetroWithTabsScreenParams = {
    [MetroWithTabsScreens.SelectStations]: { from?: string; to?: string; };
    [MetroWithTabsScreens.TicketDetails]: { transaction_id: string; };
}

export type MetroWithTabsScreenProps<RouteName extends keyof MetroWithTabsScreenParams = MetroWithTabsScreens> = NativeStackScreenProps<MetroWithTabsScreenParams, RouteName>;
export type MetroWithTabsStackNavigationProp<RouteName extends keyof MetroWithTabsScreenParams = MetroWithTabsScreens> = NativeStackNavigationProp<MetroWithTabsScreenParams, RouteName>;
export type MetroWithTabsStackRouteProp<RouteName extends keyof MetroWithTabsScreenParams = MetroWithTabsScreens> = RouteProp<MetroWithTabsScreenParams, RouteName>;


const MetroWithTabsStack = () => {
    return (
        <Stack.Navigator initialRouteName={MetroWithTabsScreens.SelectStations}>
            <Stack.Screen name={MetroWithTabsScreens.SelectStations} options={{ headerShown: false }}>
                {() => (
                    <SelectedStationsProvider>
                        <SelectStationsScreen />
                    </SelectedStationsProvider>
                )}
            </Stack.Screen>
            <Stack.Screen name={MetroWithTabsScreens.TicketDetails} options={{ headerShown: false }} component={TicketDetailsScreen} />
        </Stack.Navigator>
    )
}

export default MetroWithTabsStack;
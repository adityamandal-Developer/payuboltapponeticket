import React, { useEffect, useState, useRef } from 'react';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { NavigatorScreenParams, RouteProp } from '@react-navigation/native';
import ChooseTicketTypeScreen from '../../screens/metro/ChooseTicketTypeScreen';
import BuyTicketScreen from '../../screens/metro/BuyTicket/BuyTicketScreen';
import { GetMetroFaresApiResponse } from '../../services/apis/metro/fare/types';
import MetroTabs, { MetroTabScreenParams } from './MetroTabs';
import IssueDetailsScreen from '../../screens/metro/IssueDetailsScreen';
import MetroSelectionScreen from '../../screens/metro/MetroSelectionScreen';
import RaiseIssueScreen from '../../screens/metro/RaiseIssueScreen';
import IssueChatScreen from '../../screens/metro/IssueChatScreen';
import { useMutateCurrectCity } from '../../services/apis/city/hooks';
import FullScreenLoader from '../../components/common/Loaders/FullScreenLoader';
import { useCurrentLocation } from '../../hooks/useCurrentLocation';
import ChooseStation from '../../screens/metro/ChooseStation/ChooseStation';
import { ChooseStationProvider } from '../../screens/metro/ChooseStation/ChooseStationContext';
import RecentTransactionScreen from '../../screens/metro/RecentTransactionScreen';
import IssuesScreen from '../../screens/metro/IssuesScreen';
import MyAccountScreen from '../../screens/common/MyAccountScreen';
import FAQScreen from '../../screens/common/Faq/FaqScreen';

const Stack = createNativeStackNavigator();

export enum MetroScreens {
  MetroTabs = 'MetroTabs',
  MetroSelection = 'MetroSelection',
  ChooseStation = 'ChooseStation',
  RecentTransactions = 'RecentTransactions',
  ChooseTicketType = 'ChooseTicketType',
  BuyTicket = 'BuyTicket',
  RaiseIssue = 'RaiseIssue',
  Issues = 'Issues',
  IssueDetails = 'IssueDetails',
  IssueChat = 'IssueChat',
  MyAccount = 'MyAccount',
  FaqScreen = 'FaqScreen',
}

export type MetroScreenParams = {
  [MetroScreens.MetroTabs]: NavigatorScreenParams<MetroTabScreenParams>;
  [MetroScreens.MetroSelection]: undefined;
  [MetroScreens.ChooseStation]: {
    type: 'FROM' | 'TO';
    from?: string;
    selectedLineId?: string;
    to?: string;
  };
  [MetroScreens.RecentTransactions]: { cityCode: string };
  [MetroScreens.ChooseTicketType]: {
    startStation: string;
    destinationStation: string;
    cityCode: string;
  };
  [MetroScreens.BuyTicket]: {
    item: GetMetroFaresApiResponse['result'][number];
    startStation: string;
    destinationStation: string;
    cityCode: string;
    isSingleProvider: boolean;
  };
  [MetroScreens.RaiseIssue]: {
    transaction_id: string;
    orders: {
      startStation: string;
      destinationStation: string;
      transaction_id: string;
    }[];
  };
  [MetroScreens.IssueChat]: { issueId: string };
  [MetroScreens.Issues]: undefined;
  [MetroScreens.IssueDetails]: { transaction_id: string };
  [MetroScreens.MyAccount]: undefined;
  [MetroScreens.FaqScreen]: undefined;
};

export type MetroScreenProps<
  RouteName extends keyof MetroScreenParams = MetroScreens,
> = NativeStackScreenProps<MetroScreenParams, RouteName>;
export type MetroStackNavigationProp<
  RouteName extends keyof MetroScreenParams = MetroScreens,
> = NativeStackNavigationProp<MetroScreenParams, RouteName>;
export type MetroStackRouteProp<
  RouteName extends keyof MetroScreenParams = MetroScreens,
> = RouteProp<MetroScreenParams, RouteName>;

const MetroStack = () => {
  const [isCityCodeAvilable, setIsCityCodeAvilable] = useState<null | boolean>(
    null,
  );
  const { mutateAsync: currectCity, isPending: currectCityLoading } =
    useMutateCurrectCity(
      () => setIsCityCodeAvilable(true),
      () => setIsCityCodeAvilable(false),
    );

  const {
    latitude,
    longitude,
    error,
    loading: locationLoading,
  } = useCurrentLocation({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0,
    distanceFilter: 0,
    maxRetries: 2,
  });

  // Track if we've already attempted to get city code
  const hasAttemptedCityCode = useRef(false);

  useEffect(() => {
    // If we have coordinates, try to get city code
    if (latitude && longitude && !hasAttemptedCityCode.current) {
      hasAttemptedCityCode.current = true;
      currectCity({ latitude, longitude });
    }
    // If we have an error and haven't attempted yet, set city code to false
    else if (error && !hasAttemptedCityCode.current) {
      hasAttemptedCityCode.current = true;
      currectCity({});
    } else {
      currectCity({});
    }
  }, [latitude, longitude, error, currectCity]);

  // Show loading state only when location is loading and we don't have city code yet
  const isLoading =
    (locationLoading || currectCityLoading) && isCityCodeAvilable === null;

  // Determine the initial route based on city code availability
  const initialRoute =
    isCityCodeAvilable === true
      ? MetroScreens.MetroTabs
      : MetroScreens.MetroSelection;

  if (isLoading) {
    return <FullScreenLoader />;
  }

  return (
    <Stack.Navigator initialRouteName={initialRoute}>
      {/* METRO FLOW */}
      <Stack.Screen
        name={MetroScreens.MetroTabs}
        options={{ headerShown: false }}
        component={MetroTabs}
      />
      <Stack.Screen
        name={MetroScreens.MetroSelection}
        options={{ headerShown: false }}
        component={MetroSelectionScreen}
      />
      <Stack.Screen
        name={MetroScreens.ChooseStation}
        options={{ headerShown: false }}
      >
        {() => (
          <ChooseStationProvider>
            <ChooseStation />
          </ChooseStationProvider>
        )}
      </Stack.Screen>
      <Stack.Screen
        name={MetroScreens.RecentTransactions}
        options={{ headerShown: false }}
        component={RecentTransactionScreen}
      />
      <Stack.Screen
        name={MetroScreens.ChooseTicketType}
        options={{ headerShown: false }}
        component={ChooseTicketTypeScreen}
      />
      <Stack.Screen
        name={MetroScreens.BuyTicket}
        options={{ headerShown: false }}
        component={BuyTicketScreen}
      />

      {/* ISSUE */}
      <Stack.Screen
        name={MetroScreens.RaiseIssue}
        options={{ headerShown: false }}
        component={RaiseIssueScreen}
      />
      <Stack.Screen
        name={MetroScreens.Issues}
        options={{ headerShown: false }}
        component={IssuesScreen}
      />
      <Stack.Screen
        name={MetroScreens.IssueDetails}
        options={{ headerShown: false }}
        component={IssueDetailsScreen}
      />
      <Stack.Screen
        name={MetroScreens.IssueChat}
        options={{ headerShown: false }}
        component={IssueChatScreen}
      />

      {/* PROFILE */}
      <Stack.Screen
        name={MetroScreens.MyAccount}
        options={{ headerShown: false }}
        component={MyAccountScreen}
      />
      <Stack.Screen
        name={MetroScreens.FaqScreen}
        options={{ headerShown: false }}
        component={FAQScreen}
      />
    </Stack.Navigator>
  );
};

export default MetroStack;

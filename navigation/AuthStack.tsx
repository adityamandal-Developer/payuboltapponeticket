import React, { useEffect } from 'react'
import { createNativeStackNavigator, NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { NavigatorScreenParams, RouteProp } from '@react-navigation/native';
import DetailsScreen from '../screens/auth/DetailsScreen';
import SuccessScreen from '../screens/auth/SuccessScreen';
import { useFetchLoggedInUser, useMutateSetFcmToken } from '../services/apis/auth/hooks';
import FullScreenLoader from '../components/common/Loaders/FullScreenLoader';
import MetroStack, { MetroScreenParams } from './metro/MetroStack';
import useSessionTracker from '../hooks/useSessionTracker';
import RideHailingStack from './RideHailing/RideHailingStack';
import TransportationSelectionScreen from '../screens/metro/TransportationSelection/TransportationSelectionScreen';
import messaging from '@react-native-firebase/messaging';

const Stack = createNativeStackNavigator();

export enum AuthScreens {
    TransportationSelectionScreen = "TransportationSelectionScreen",
    Details = "Details",
    Success = "Success",
    MetroStack = 'MetroStack',
    RideHailingStack = "RideHailingStack"
}

export type AuthScreenParams = {
    [AuthScreens.TransportationSelectionScreen]: undefined;
    [AuthScreens.Details]: undefined;
    [AuthScreens.Success]: {
        title: string;
        message: string;
        buttonText?: string;
        showButton?: boolean;
        isSuccess: boolean;
        navigateTo?: boolean;
    };
    [AuthScreens.MetroStack]: NavigatorScreenParams<MetroScreenParams>;
    [AuthScreens.RideHailingStack]: NavigatorScreenParams<MetroScreenParams>
}

export type AuthScreenProps<RouteName extends keyof AuthScreenParams = AuthScreens> = NativeStackScreenProps<AuthScreenParams, RouteName>;
export type AuthStackNavigationProp<RouteName extends keyof AuthScreenParams = AuthScreens> = NativeStackNavigationProp<AuthScreenParams, RouteName>;
export type AuthStackRouteProp<RouteName extends keyof AuthScreenParams = AuthScreens> = RouteProp<AuthScreenParams, RouteName>;


const AuthStack = () => {

    const { data: loggedInUser, isPending: loggedInUserLoading } = useFetchLoggedInUser();
    const { mutateAsync: setFcmToken } = useMutateSetFcmToken(() => { });

    if (loggedInUserLoading) {
        return <FullScreenLoader />
    }
    useSessionTracker(loggedInUser?.user._id || "");
    const getFCMToken = async () => {
        try {
            const token = await messaging().getToken();
            setFcmToken({ fcmToken: token }).then((res) => {
                console.log("res", res);
            });
        } catch (error) {
            console.log("error", error);
        }
    };

    useEffect(() => {
        getFCMToken();
    }, [])

    const initialRoute = loggedInUser?.user?.firstSetup ? AuthScreens.Details : AuthScreens.TransportationSelectionScreen;

    return (
        <Stack.Navigator initialRouteName={initialRoute}>
            <Stack.Screen name={AuthScreens.TransportationSelectionScreen} options={{ headerShown: false }} component={TransportationSelectionScreen} />
            <Stack.Screen name={AuthScreens.Details} options={{ headerShown: false }} component={DetailsScreen} />
            <Stack.Screen name={AuthScreens.Success} options={{ headerShown: false }} component={SuccessScreen} />
            <Stack.Screen name={AuthScreens.MetroStack} options={{ headerShown: false }} component={MetroStack} />
            <Stack.Screen name={AuthScreens.RideHailingStack} options={{ headerShown: false }} component={RideHailingStack} />
        </Stack.Navigator>
    )
}

export default AuthStack;
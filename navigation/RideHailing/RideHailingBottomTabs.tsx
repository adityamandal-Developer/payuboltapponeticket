import React from 'react'
import { RouteProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp, BottomTabScreenProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HistoryIcon from '../../assets/icons/HistoryIcon';
import UserIcon from '../../assets/icons/UserIcon';
import HomeIcon from '../../assets/icons/HomeIcon';
import { CustomText } from '../../components/common/Text/CustomText';
import { ms, mvs } from 'react-native-size-matters';
import { useTheme } from '../../theme/ThemeProvider';
import { RideApp } from '../../apps/RideHailing/src';
import FullScreenLoader from '../../components/common/Loaders/FullScreenLoader';
import MyRidesScreen from '../../apps/RideHailing/screens/MyRidesScreen';
import { useFetchLoggedInUser } from '../../services/apis/auth/hooks';
import ProfileScreen from '../../screens/common/Profile/ProfileScreen';

const Tab = createBottomTabNavigator();

export enum RideTabScreens {
    RideAppScreen="RideAppScreen",
    RideOrdersScreen = "RideOrdersScreen",
    Profile = "Profile"
}

export type RideTabScreenParams = {
    [RideTabScreens.RideAppScreen]: undefined;
    [RideTabScreens.RideOrdersScreen]: undefined;
    [RideTabScreens.Profile]: undefined
}

export type RideTabScreenProps<RouteName extends keyof RideTabScreenParams = RideTabScreens> = BottomTabScreenProps<RideTabScreenParams, RouteName>;
export type RideTabsNavigationProp<RouteName extends keyof RideTabScreenParams = RideTabScreens> = BottomTabNavigationProp<RideTabScreenParams, RouteName>;
export type RideTabsRouteProp<RouteName extends keyof RideTabScreenParams = RideTabScreens> = RouteProp<RideTabScreenParams, RouteName>;


const RideTabs = () => {
    const { theme } = useTheme();
    const { goBack } = useNavigation();

    const { data, isLoading } = useFetchLoggedInUser();

    if (isLoading) {
        return <FullScreenLoader />
    }

    console.log("data?.user?.moNumber", data?.user?.moNumber)

    const onPressBackRideFlow = () => {
        goBack();
    }
    const getHomeTabIcon = (focused: boolean) => {
        return (<HomeIcon size={ms(35)} color={focused ? theme.colors.primary[500] : "#71717a"} />)
    }

    const getHistoryTabIcon = (focused: boolean) => {
        return (<HistoryIcon size={ms(28)} color={focused ? theme.colors.primary[500] : "#71717a"} />)
    }

    const getProfileTabIcon = (focused: boolean) => {
        return (<UserIcon size={ms(25)} color={focused ? theme.colors.primary[500] : "#71717a"} />)
    }
    return (
        <Tab.Navigator screenOptions={{ tabBarStyle: { height: mvs(60), paddingBottom: mvs(5), paddingTop: mvs(5), backgroundColor: theme.colors.background } }}>
            <Tab.Screen name={RideTabScreens.RideAppScreen} options={{
                headerShown: false,
                tabBarLabel: ({ focused }) => (
                    <CustomText style={{
                        lineHeight: ms(14),
                        marginBottom: mvs(4),
                        fontSize: ms(10),
                        fontWeight: focused ? "600" : '400',
                        color: focused ? theme.colors.primary[500] : "#71717a",
                    }}>
                        Home
                    </CustomText>
                ),
                tabBarIcon: ({ focused }) => getHomeTabIcon(focused),
            }}>
                {() => (
                    <RideApp
                        contact={data?.user?.moNumber || 1}
                        name={data?.user?.name || ""}
                        email={data?.user?.username || ""}
                        fcmToken=""
                        onPressBackRideFlow={onPressBackRideFlow}
                    />
                )}
            </Tab.Screen>

            <Tab.Screen name={RideTabScreens.RideOrdersScreen} options={{
                headerShown: false, tabBarLabel: ({ focused }) => (
                    <CustomText style={{
                        lineHeight: ms(14),
                        marginBottom: mvs(4),
                        fontSize: ms(10),
                        fontWeight: focused ? "600" : '400',
                        color: focused ? theme.colors.primary[500] : "#71717a",
                    }}>
                        My Rides
                    </CustomText>
                ),
                tabBarIcon: ({ focused }) => getHistoryTabIcon(focused),
            }} component={MyRidesScreen} />

            {/* <Tab.Screen name={RideTabScreens.Profile} options={{
                headerShown: false, tabBarLabel: ({ focused }) => (
                    <CustomText style={{
                        lineHeight: ms(14),
                        marginBottom: mvs(4),
                        fontSize: ms(10),
                        fontWeight: focused ? "600" : '400',
                        color: focused ? theme.colors.primary[500] : "#71717a",
                    }}>
                        Account
                    </CustomText>
                ),
                tabBarIcon: ({ focused }) => getProfileTabIcon(focused),
            }} component={ProfileScreen} /> */}

        </Tab.Navigator>
    )
}

export default RideTabs;
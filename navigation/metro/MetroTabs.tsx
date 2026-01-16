import React from 'react'
import { NavigatorScreenParams, RouteProp } from '@react-navigation/native';
import ProfileScreen from '../../screens/common/Profile/ProfileScreen';
import { BottomTabNavigationProp, BottomTabScreenProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HistoryIcon from '../../assets/icons/HistoryIcon';
import UserIcon from '../../assets/icons/UserIcon';
import HomeIcon from '../../assets/icons/HomeIcon';
import HistoryStack from './HistoryStack';
import MetroWithTabsStack, { MetroWithTabsScreenParams } from './MetroWithTabsStack';
import { CustomText } from '../../components/common/Text/CustomText';
import { ms, mvs } from 'react-native-size-matters';
import { useTheme } from '../../theme/ThemeProvider';

const Tab = createBottomTabNavigator();

export enum MetroTabScreens {
    MetroWithTabsStack = "MetroWithTabsStack",
    HistoryStack = "HistoryStack",
    Profile = "Profile",
    IssuesStack = "IssuesStack",
}

export type MetroTabScreenParams = {
    [MetroTabScreens.MetroWithTabsStack]: NavigatorScreenParams<MetroWithTabsScreenParams>;
    [MetroTabScreens.HistoryStack]: undefined;
    [MetroTabScreens.Profile]: undefined;
    [MetroTabScreens.IssuesStack]: undefined;
}

export type MetroTabScreenProps<RouteName extends keyof MetroTabScreenParams = MetroTabScreens> = BottomTabScreenProps<MetroTabScreenParams, RouteName>;
export type MetroTabsNavigationProp<RouteName extends keyof MetroTabScreenParams = MetroTabScreens> = BottomTabNavigationProp<MetroTabScreenParams, RouteName>;
export type MetroTabsRouteProp<RouteName extends keyof MetroTabScreenParams = MetroTabScreens> = RouteProp<MetroTabScreenParams, RouteName>;


const MetroTabs = () => {
    const { theme } = useTheme();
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
        <Tab.Navigator screenOptions={{ tabBarStyle: { height: mvs(60), paddingBottom: mvs(5), paddingTop: mvs(5), backgroundColor: theme.colors.background } }} initialRouteName={MetroTabScreens.MetroWithTabsStack}>
            <Tab.Screen name={MetroTabScreens.MetroWithTabsStack} options={{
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
            }} component={MetroWithTabsStack} />

            <Tab.Screen name={MetroTabScreens.HistoryStack} options={{
                headerShown: false, tabBarLabel: ({ focused }) => (
                    <CustomText style={{
                        lineHeight: ms(14),
                        marginBottom: mvs(4),
                        fontSize: ms(10),
                        fontWeight: focused ? "600" : '400',
                        color: focused ? theme.colors.primary[500] : "#71717a",
                    }}>
                        My Tickets
                    </CustomText>
                ),
                tabBarIcon: ({ focused }) => getHistoryTabIcon(focused),
            }} component={HistoryStack} />

            <Tab.Screen name={MetroTabScreens.Profile} options={{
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
            }} component={ProfileScreen} />
        </Tab.Navigator>
    )
}

export default MetroTabs;
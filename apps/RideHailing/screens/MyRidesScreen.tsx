import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { OrdersScreen } from '../src'
import { useNavigation } from '@react-navigation/native'
import { RideScreens, RideStackNavigationProp } from '../../../navigation/RideHailing/RideHailingStack'
import { useFetchLoggedInUser } from '../../../services/apis/auth/hooks'
import Header from '../../../components/common/Header/Header'
import { RideTabScreens, RideTabsNavigationProp } from '../../../navigation/RideHailing/RideHailingBottomTabs'

const MyRidesScreen = () => {
    const { navigate, goBack } = useNavigation<RideTabsNavigationProp & RideStackNavigationProp>();
    const { data } = useFetchLoggedInUser();
    const onPressBookARide = () => {
        navigate(RideTabScreens.RideAppScreen);
    }

    const onPressCard = (orderId: string) => {
        navigate(RideScreens.RideOrderDetailsScreen, { orderId });
    }

    const onPressBackRideFlow = () => {
        goBack();
    }

    return (
        <View style={{ flex: 1 }}>
            <Header
                title='My Rides'
                showHomeButton={false}
            />
            <OrdersScreen
                user={{
                    contact: data?.user?.moNumber || 1,
                    name: data?.user?.name || "",
                    email: data?.user?.username,
                    fcmToken: "",
                    onPressBackRideFlow: onPressBackRideFlow
                }}
                onPressBookARide={onPressBookARide}
                onPressCard={onPressCard}
            />
        </View>
    )
}

export default MyRidesScreen

const styles = StyleSheet.create({})
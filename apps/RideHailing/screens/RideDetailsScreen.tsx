import { Linking, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { RideStackNavigationProp } from '../src/navigation/RideStack';
import { OrderDetailsScreen } from '../src';
import { useFetchLoggedInUser } from '../../../services/apis/auth/hooks';
import Header from '../../../components/common/Header/Header';
import { RideScreens, RideStackRouteProp } from '../../../navigation/RideHailing/RideHailingStack';

const RideDetailsScreen = () => {
    const {goBack} = useNavigation();
    const {params: {orderId}} = useRoute<RideStackRouteProp<RideScreens.RideOrderDetailsScreen>>();
    const { data } = useFetchLoggedInUser();
    const contactEmail = "support@oneticket.co.in";
    const onPressHelpAndSupport = () => {
        Linking.openURL(`mailto:${contactEmail}`)
    }
    const onPressBackRideFlow = () => {
        goBack();
    }
    return (
        <View style={{ flex: 1 }}>
            <Header
                title='Ride Details'
                showHomeButton={false}
            />
            <OrderDetailsScreen
                orderId={orderId}
                onPressHelpAndSupport={onPressHelpAndSupport}
                user={{
                    contact: data?.user?.moNumber || 1,
                    name: data?.user?.name || "",
                    email: data?.user?.username,
                    fcmToken: "",
                    onPressBackRideFlow: onPressBackRideFlow
                }}
            />
        </View>
    )
}

export default RideDetailsScreen

const styles = StyleSheet.create({})
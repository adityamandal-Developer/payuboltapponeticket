import React from 'react'
import { AuthProvider } from '../../context/AuthContext'
import { AppProps } from '../../App';
import TripDetailsScreen from './TripDetailsScreen';
import { validateProps } from '../../utils/validateProps';
import { Text, View } from 'react-native';

export type OnPressHelpAndSupportData = {
    order_id: string;
    transaction_id: string;
}

type TripDetailsWithProviderProps = {
    user: AppProps;
    orderId: string;
    onPressHelpAndSupport: (data: OnPressHelpAndSupportData) => void
};

const TripDetailsWithProvider = (props: TripDetailsWithProviderProps) => {
    const validate = validateProps(props.user);
    return (
        validate.success ?
            <AuthProvider user={props.user}>
                <TripDetailsScreen
                    orderId={props.orderId}
                    onPressHelpAndSupport={props.onPressHelpAndSupport}
                />
            </AuthProvider>
            :
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>{validate.message || "Invalid Props"}</Text>
            </View>
    )
}

export default TripDetailsWithProvider
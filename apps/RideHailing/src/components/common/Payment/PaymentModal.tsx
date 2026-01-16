import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import AppButton from "../AppButton";
import { useNavigation } from "@react-navigation/native";
import { AuthScreens, AuthStackNavigationProp } from "../../../navigation/AuthStack";

interface PaymentModalProps {
    amount: number;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ amount }) => {
    const { navigate } = useNavigation<AuthStackNavigationProp<AuthScreens.LocationSelectionScreen>>();
    return (
        <View style={styles.container}>
            <Image
                source={require("../../../assets/images/payment.png")} // change path as needed
                style={styles.image}
                resizeMode="contain"
            />
            <Text style={styles.title}>Please pay ₹{amount}</Text>
            <Text style={styles.subtitle}>
                Pay exact amount to driver via cash/UPI
            </Text>

            {/* <View style={{width: "100%"}}>
                <AppButton
                    title="Done"
                    onPress={() => navigate(AuthScreens.LocationSelectionScreen)}
                />
            </View> */}
        </View>
    );
};

export default PaymentModal;

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        borderRadius: 16,
        paddingVertical: 20,
    },
    image: {
        width: 64,
        height: 64,
        marginBottom: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: "600",
        color: "#000",
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 14,
        color: "#7C7C7C",
        textAlign: "center",
    },
});

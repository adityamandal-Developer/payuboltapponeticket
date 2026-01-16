import React, { useRef } from "react";
import { View, Text, StyleSheet } from "react-native";
import AppButton from "../AppButton";
import SectionContainer from "../../layout/SectionContainer";
import SourceDestinationCard from "../SourceDestinationCard/SourceDestinationCard";
import { useNavigation } from "@react-navigation/native";
import { AuthStackNavigationProp } from "../../../navigation/AuthStack";
import PaymentInfo from "../RideProgress/PaymentInfo";
import BottomSheet, { BottomSheetAutoHeightRef } from "../BottomSheet/BottomSheet";
import RideCancellation from "../RideCancellation/RideCancellation";

interface Props {
    sheetRef: React.RefObject<BottomSheetAutoHeightRef>;
    orderId: string;
    tripDetail: any;
    faireDetail: any;
}

const TripDetails: React.FC<Props> = ({ sheetRef, orderId, tripDetail, faireDetail }) => {
    const refCancelRideSheet = useRef<BottomSheetAutoHeightRef>(null);

    return (
        <>
            <BottomSheet ref={sheetRef}>
                <View style={styles.container}>
                    <Text style={styles.heading}>Trip details</Text>
                    <SectionContainer>

                        {/* ✅ Pickup & Drop */}
                        <SourceDestinationCard pickup={tripDetail?.startlocation?.name} drop={tripDetail?.endlocation?.name} />

                        {/* ✅ Payment Info */}
                        <View style={styles.paymentSection}>
                            <PaymentInfo amount={faireDetail?.estimatedFare} />
                        </View>
                    </SectionContainer>

                    {/* ✅ Buttons */}
                    <View style={styles.buttonContainer}>
                        <AppButton
                            title="Back"
                            onPress={() => sheetRef.current?.close()}
                            variant="primary"
                            style={{ flex: 3 }}
                        />
                        <AppButton
                            title="Cancel Ride"
                            onPress={() => refCancelRideSheet.current?.open()}
                            variant="cancel"
                            style={{ flex: 3 }}
                        />
                    </View>
                </View>
            </BottomSheet>
            <RideCancellation sheetRef={refCancelRideSheet} orderId={orderId} />
        </>
    );
};

export default TripDetails;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        borderTopRightRadius: 26,
        borderTopLeftRadius: 26,
        backgroundColor: "#F8F8F8",
    },
    heading: {
        fontSize: 20,
        fontWeight: "600",
        color: "#000",
        marginBottom: 16,
    },
    paymentSection: {
        marginTop: 16,
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 16,
    },
});

import React from "react";
import { StyleSheet, View } from "react-native";
import EventManager from "../../../utils/EventManager";
import CabInfo from "../RideProgress/CabInfo";
import RatingSection from "./RatingSection";

type RatingDriverProps = {
    rideData: any;
    onSubmit: (rating: number) => void;
};

const RatingDriver: React.FC<RatingDriverProps> = ({ rideData, onSubmit }) => {

    // Called when the user clicks a star
    const handleStarClick = (rating: number) => {
        EventManager.trackEvent("Rating_stars_clicked", {
            order_id: rideData?.OrderId,
            provider_id: rideData?.provider_id,
            pickup_address: rideData?.tripDetail?.startlocation?.name,
            pickup_coordinates: rideData?.tripDetail?.startlocation?.gps,
            drop_address: rideData?.tripDetail?.endlocation?.name,
            drop_coordinates: rideData?.tripDetail?.endlocation?.gps,
            rating_given: rating
        });
    };

    // Called when the rating is submitted
    const handleSubmit = (rating: number) => {
        EventManager.trackEvent("Rating_submitted", {
            order_id: rideData?.OrderId,
            provider_id: rideData?.provider_id,
            pickup_address: rideData?.tripDetail?.startlocation?.name,
            pickup_coordinates: rideData?.tripDetail?.startlocation?.gps,
            drop_address: rideData?.tripDetail?.endlocation?.name,
            drop_coordinates: rideData?.tripDetail?.endlocation?.gps,
            rating_given: rating
        });
        onSubmit(rating); // preserve existing behavior
    };

    return (
        <View style={styles.container}>
            {/* Driver Info */}
            <CabInfo
                driverName={rideData?.driverDetail?.person?.name}
                vehicleType={`${rideData?.vehicleDetail?.variant || ''} - ${rideData?.vehicleDetail?.model || ''}`}
                vehicleNumber={rideData?.vehicleDetail?.registration}
                driverRating={rideData?.driverDetail?.rating ?? 4.0} // if not present, default to 4.0
            />

            <View style={styles.divider} />

            {/* Rating Component */}
            <View style={styles.ratingSection}>
                <RatingSection
                    onStarPress={handleStarClick}
                    onSubmit={handleSubmit}
                />
            </View>
        </View>
    );
};

export default RatingDriver;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        padding: 16,
    },
    divider: {
        height: 1,
        backgroundColor: '#EDEDED',
        marginVertical: 8
    },
    ratingSection: {
        paddingTop: 8,
    },
});


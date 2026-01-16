import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import { Linking, StyleSheet, View } from "react-native";
import RideConfirmedCard from "../../components/common/RideConfirmed/RideConfirmed";
import TripDetails from "../../components/common/TripDetails/TripDetails";
import PaymentModal from "../../components/common/Payment/PaymentModal";
import { useRideStatusContext } from "../../context/RideStatusContext";
import MapComponent from "./MapComponent";
import EventManager from "../../utils/EventManager";
import { RideScreens, RideStackRouteProp } from "../../navigation/RideStack";
import { AuthScreens, AuthStackNavigationProp } from "../../navigation/AuthStack";
import BottomSheet, { BottomSheetAutoHeightRef } from "../../components/common/BottomSheet/BottomSheet";
import RatingSection from "../../components/common/Rating/RatingSection";

const RideConfirmedScreen = () => {
  const {
    params: { orderId },
  } = useRoute<RideStackRouteProp<RideScreens.RideConfirmedScreen>>();
  const { navigate } = useNavigation<AuthStackNavigationProp>();

  const { rideStatus } = useRideStatusContext();
  const driver = rideStatus?.result?.driverDetail;
  const vehicle = rideStatus?.result?.vehicleDetail;
  const otp = rideStatus?.result?.Otp?.token?.split("") || [];
  const tripDetail = rideStatus?.result?.tripDetail;
  const faireDetail = rideStatus?.result?.faireDetail;
  const rideState = rideStatus?.result?.RideState;

  const refTripSheet = useRef<BottomSheetAutoHeightRef>(null);
  const refPaymentSheet = useRef<BottomSheetAutoHeightRef>(null);
  const refRatingSheet = useRef<BottomSheetAutoHeightRef>(null);
  const refCancelRideSheet = useRef<BottomSheetAutoHeightRef>(null);

  const [paymentShown, setPaymentShown] = useState(false);

  // Automatically open PaymentModal when ride ends
  useEffect(() => {
    if (rideState === "RIDE_ENDED" && !paymentShown) {
      refPaymentSheet.current?.open();
      setPaymentShown(true);
      EventManager.trackEvent("Payment_screen_displayed", {
        order_id: orderId,
        driver_contact_number: driver?.contact?.phone,
        pickup_address: tripDetail?.startlocation?.name,
        pickup_coordinates: tripDetail?.startlocation?.gps,
        drop_address: tripDetail?.endlocation?.name,
        drop_coordinates: tripDetail?.endlocation?.gps
      });
    }
  }, [rideState, paymentShown]);

  const handleCallDriver = () => {
    if (driver?.contact.phone) {

      EventManager.trackEvent("Call_driver_clicked", {
        order_id: orderId,
        driver_contact_number: driver?.contact?.phone,
        pickup_address: tripDetail?.startlocation?.name,
        pickup_coordinates: tripDetail?.startlocation?.gps,
        drop_address: tripDetail?.endlocation?.name,
        drop_coordinates: tripDetail?.endlocation?.gps
      });

      const phoneNumber = `tel:${driver.contact.phone}`;
      Linking.openURL(phoneNumber).catch((err) =>
        console.log("Failed to open dialer:", err)
      );
    }
  };

  const handleTripDetailsPress = () => {
    EventManager.trackEvent("Trip_details_clicked", {
      order_id: orderId,
      driver_contact_number: driver?.contact?.phone,
      pickup_address: tripDetail?.startlocation?.name,
      pickup_coordinates: tripDetail?.startlocation?.gps,
      drop_address: tripDetail?.endlocation?.name,
      drop_coordinates: tripDetail?.endlocation?.gps
    });
    refTripSheet.current?.open();
  };

  return (
    <View style={styles.container}>
      <MapComponent />
      <RideConfirmedCard
        car={{
          plateNumber: vehicle?.registration ?? "N/A",
          carDetails: `${vehicle?.make ?? ""} ${vehicle?.model ?? ""} - ${vehicle?.category ?? ""
            }`,
          arrived: rideStatus?.result?.OrderStatus?.toLowerCase() === "active",
          variant: vehicle?.variant ?? "",
          image: rideStatus?.result?.vehicleImage ?? "",
        }}
        driver={{
          name: driver?.person?.name ?? "Unknown",
          phone: driver?.contact?.phone ?? "Unknown",
          rating: 4.8,
          image: driver?.image || "",
          otp: otp.length ? otp : ["0", "0", "0", "0", "0", "0"],
        }}
        onCarPress={handleCallDriver}
        onTripDetailsPress={handleTripDetailsPress}
      />

      {/* Trip Details Bottom Sheet */}
      <TripDetails
          sheetRef={refTripSheet}
          orderId={orderId}
          tripDetail={tripDetail}
          faireDetail={faireDetail}
        />

      {/* Payment Modal (opens when RIDE_ENDED) */}
      <BottomSheet ref={refPaymentSheet} onClose={() => {
        refRatingSheet.current?.open();
      }}>
        <PaymentModal amount={rideStatus?.result?.finalAmountToPay || faireDetail?.estimatedFare || 0} />
      </BottomSheet>

      <BottomSheet ref={refRatingSheet} onClose={() => {
        navigate(AuthScreens.LocationSelectionScreen)}
        }>
          <RatingSection
          onSubmit={() => navigate(AuthScreens.LocationSelectionScreen)}
          />
      </BottomSheet>
    </View>
  );
};

export default RideConfirmedScreen;

const styles = StyleSheet.create({
  container: { flex: 1, }
});

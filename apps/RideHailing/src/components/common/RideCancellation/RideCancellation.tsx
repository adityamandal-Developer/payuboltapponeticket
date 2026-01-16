import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SuccessIcon from '../../../assets/icons/SuccessIcon';
import { useRideStatusContext } from '../../../context/RideStatusContext';
import {
  AuthScreens,
  AuthStackNavigationProp,
} from '../../../navigation/AuthStack';
import { formatVehicleType } from '../../../screens/RideSelection/utils/function';
import { rideCancelApi } from '../../../services/ride/rideInit/apis';
import EventManager from '../../../utils/EventManager';
import AppButton from '../AppButton';
import ChevronLeftIcon from '../../../assets/icons/ChevronLeftIcon';
import BottomSheet, { BottomSheetAutoHeightRef } from '../BottomSheet/BottomSheet';
// import { RadioButton } from 'react-native-paper';

type RideCancellationProps = {
  sheetRef: React.RefObject<BottomSheetAutoHeightRef>;
  orderId: string;
};

const RideCancellation = ({ sheetRef, orderId }: RideCancellationProps) => {
  const { replace } = useNavigation<AuthStackNavigationProp>();
  const confirmSheetRef = useRef<BottomSheetAutoHeightRef>(null);
  const successSheetRef = useRef<BottomSheetAutoHeightRef>(null);
  const failureSheetRef = useRef<BottomSheetAutoHeightRef>(null);
  const [loading, setLoading] = useState(false);
  const [loadingConfirm, setLoadingConfirm] = useState(false);
  const [cancelData, setCancelData] = useState<any>(null);
  const [selectedReason, setSelectedReason] = useState<string | any>(null);
  const { rideStatus } = useRideStatusContext();
  const ride = rideStatus?.result;
  const pickup = ride?.tripDetail?.startlocation;
  const drop = ride?.tripDetail?.endlocation;

  const reasons = [
    'Selected wrong pickup location',
    'Selected wrong drop location',
    'Booked by mistake',
    'Selected different service/vehicle',
    'Taking too long to confirm the ride',
    'Got a ride elsewhere',
    'Others',
  ];

  const trackCancelEvent = (eventName: string, reason?: string) => {
    const [pickupLat, pickupLng] = pickup?.gps?.split(',') || [null, null];
    const [dropLat, dropLng] = drop?.gps?.split(',') || [null, null];

    EventManager.trackEvent(eventName, {
      timestamp: new Date().toISOString(),
      SNP: ride?.providerId || 'NA',
      order_id: ride?.OrderId || orderId || 'NA',
      cancellation_reason: reason || 'NA',
      pickup_address: pickup?.name || 'NA',
      pickup_lat: pickupLat || 0,
      pickup_long: pickupLng || 0,
      drop_address: drop?.name || 'NA',
      drop_lat: dropLat || 0,
      drop_long: dropLng || 0,
      vehicle_type: formatVehicleType(ride?.vehicleDetail?.category),
    });
  };

  // Step 2: after selecting reason and clicking continue -> run soft cancel
  const handleSoftCancel = async () => {
    if (!selectedReason) return;
    trackCancelEvent('Cancel_Trip_Clicked', selectedReason);
    try {
      setLoading(true);
      const payload = { type: 'SOFT_CANCEL', orderId, cancellation_reason_id: "001" };
      const res = await rideCancelApi(payload);
      if (res.status === 'success') {
        setCancelData(res.result);
        confirmSheetRef.current?.open();
      } else {
        trackCancelEvent('Cancellation_Failed', selectedReason);
        failureSheetRef.current?.open();
      }
    } catch (e) {
      trackCancelEvent('Cancellation_Failed', selectedReason);
      failureSheetRef.current?.open();
    } finally {
      setLoading(false);
    }
  };

  // Step 3: user confirms final cancel
  const handleConfirmCancel = async () => {
    trackCancelEvent('Cancellation_Confirmation_Clicked', selectedReason);
    try {
      setLoadingConfirm(true);
      const payload = { type: 'CONFIRM_CANCEL', orderId, cancellation_reason_id: "001", };
      const res = await rideCancelApi(payload);
      if (res.status === 'success') {
        confirmSheetRef.current?.close();
        successSheetRef.current?.open();
        trackCancelEvent('Cancellation_Confirm_Displayed', selectedReason);
        // replace(AuthScreens.LocationSelectionScreen);
      } else {
        trackCancelEvent('Cancellation_Failed', selectedReason);
        failureSheetRef.current?.open();
      }
    } catch (e) {
      trackCancelEvent('Cancellation_Failed', selectedReason);
      failureSheetRef.current?.open();
    } finally {
      setLoadingConfirm(false);
    }
  };

  const handleCloseSuccess = () => {
    successSheetRef.current?.close();
    replace(AuthScreens.LocationSelectionScreen);
  };

  return (

    <>
      {/* Reason Selection Sheet */}
      <BottomSheet ref={sheetRef}>
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>Why do you want to cancel?</Text>
          <View style={styles.reasonList}>
            {reasons.map(reason => (
              <TouchableOpacity
                key={reason}
                style={styles.reasonRow}
                onPress={() => setSelectedReason(reason)}>
                <Text style={styles.reasonText}>{reason}</Text>
                <View
                  style={[
                    styles.radioOuter,
                    selectedReason === reason && styles.radioOuterSelected,
                  ]}>
                  {selectedReason === reason && (
                    <View style={styles.radioInner} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <AppButton
            title={loading ? 'Please wait...' : 'Continue'}
            onPress={handleSoftCancel}
            disabled={!selectedReason || loading}
            variant="primary"
            style={{ width: '100%', marginTop: 16 }}
          />
        </View>
      </BottomSheet>

      {/* Final Confirmation Sheet */}
      <BottomSheet ref={confirmSheetRef}>
        <View style={styles.sheetContent}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => confirmSheetRef.current?.close()}>
              <ChevronLeftIcon size={20} color="#000000" />
            </TouchableOpacity>
            <Text style={styles.sheetTitle}>
              Are you sure you want to cancel ?
            </Text>
          </View>
          <Text style={styles.sheetMessage}>
            Your cab is on the way. Cancelling now may mean waiting longer for another ride.
          </Text>

          {cancelData?.cancellationCharges !== '0' && (
            <Text style={styles.refundText}>
              Cancellation fee of ₹{cancelData?.cancellationCharges} will be applied
            </Text>
          )}

          <View style={styles.actions}>
            <AppButton
              title="Back"
              variant="primary"
              onPress={() => confirmSheetRef.current?.close()}
              disabled={loadingConfirm}
              style={styles.backBtn}
            />
            {loadingConfirm ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <AppButton
                title="Cancel Ride"
                variant="cancel"
                disabled={loadingConfirm}
                onPress={handleConfirmCancel}
                style={{marginLeft:12}}
              />
            )}
            {/* </TouchableOpacity> */}
          </View>
        </View>
      </BottomSheet>

      {/* Success Sheet (unchanged) */}
      <BottomSheet ref={successSheetRef}>
        <View style={styles.sheetContent}>
          <SuccessIcon size={50} />
          <Text style={styles.successTitle}>Ride Cancelled</Text>
          <Text style={styles.sheetMessage}>
            Your ride has been cancelled successfully
          </Text>
          {cancelData?.cancellationCharges !== '0' && (
            <Text style={styles.refundText}>
              Cancellation fee of ₹{cancelData?.cancellationCharges} has
              been applied
            </Text>
          )}
          <AppButton
            title="Done"
            onPress={handleCloseSuccess}
            variant="primary"
            style={{ width: '100%' }}
          />
        </View>
      </BottomSheet>

      {/* Failure Sheet (unchanged) */}
      <BottomSheet ref={failureSheetRef}>
        <View style={styles.sheetContent}>
          <Image
            style={styles.failureIcon}
            source={require('../../../assets/images/exclaim.png')}
          />
          <Text style={styles.failureTitle}>Cancellation Failed</Text>
          <Text style={styles.sheetMessage}>
            We could not cancel your trip. Please try again.
          </Text>
          <AppButton
            title="Ok"
            onPress={() => failureSheetRef.current?.close()}
            style={{ width: '100%' }}
            variant="primary"
          />
        </View>
      </BottomSheet>
    </>
  );
};

export default RideCancellation;

const styles = StyleSheet.create({
  cancelButton: {
    flex: 1.5,
    paddingHorizontal: 24,
  },
  sheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
  },
  sheetContent: {
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    // marginBottom: 12,
    textAlign: 'center',
  },
  sheetMessage: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 10,
    lineHeight: 22,
  },
  reasonList: {
    width: '100%',
  },
  reasonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    borderStyle: 'dotted',
  },
  reasonText: {
    fontSize: 16,
    color: '#000000',
  },
  actions: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 14,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: {
    flex: 1,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000ff',
    marginBottom: 8,
  },
  refundText: {
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 10,
  },
  failureTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000ff',
    marginBottom: 8,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: '#00ADEF', // blue border when selected
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#00ADEF', // blue fill when selected
  },
  button: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: 'white',
    borderColor: '#E5E7EB',
  },

  header: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 14,
    marginBottom: 12,
  },
  failureIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 10,
  },
});
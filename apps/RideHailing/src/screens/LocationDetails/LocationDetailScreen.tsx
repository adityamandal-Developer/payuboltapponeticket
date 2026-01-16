import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../../components/common/AppButton';
import LoadingBar from '../../components/common/LoadingBar/LoadingBar';
import PaymentInfo from '../../components/common/RideProgress/PaymentInfo';
import SourceDestinationCard from '../../components/common/SourceDestinationCard/SourceDestinationCard';
import SectionContainer from '../../components/layout/SectionContainer';
import MapComponent from './MapComponent';
import { useRideStatusContext } from '../../context/RideStatusContext';
import { RideScreens, RideStackNavigationProp, RideStackRouteProp } from '../../navigation/RideStack';
import ErrorState from '../../components/common/ErrorState/ErrorState';
import { useAppPropsContext } from '../../context/AppPropsContext';
import PowerdBy from '../../components/common/PowerdBy';

const LocationDetailScreen = () => {
  const { onPressBackRideFlow } = useAppPropsContext();
  const { replace } = useNavigation<RideStackNavigationProp>();
  const { rideStatus, error, title } = useRideStatusContext();
  const { params: { orderId } } = useRoute<RideStackRouteProp<RideScreens.LocationDetailScreen>>();
  const [showProgress, setShowProgress] = useState(true);

  useEffect(() => {

    if (rideStatus?.result?.driverDetail?.contact?.phone && rideStatus?.result?.driverDetail?.person?.name) {
      setShowProgress(false);
      replace(RideScreens.RideConfirmedScreen, { orderId: orderId });
    }

  }, [rideStatus?.result?.driverDetail?.contact?.phone, rideStatus?.result?.driverDetail?.person?.name]);

  return (
    <View style={styles.container}>
      <MapComponent />
      <View style={styles.innerContainer}>
        {!!error
          ?
          <ErrorState
            title={title}
            message={error}
            onButtonPress={() => {
              onPressBackRideFlow && onPressBackRideFlow();
            }}
          />
          :
          <SectionContainer>
            {showProgress && (
              <LoadingBar
                duration={10000}
                text="Ride confirmed. Looking for a driver..."
              />
            )}
            <Text style={styles.heading}>Location details</Text>
            <SourceDestinationCard pickup={rideStatus?.result?.tripDetail?.startlocation?.name || ''} drop={rideStatus?.result?.tripDetail?.endlocation?.name || ''} />
            <View style={styles.paymentSection}>
              <PaymentInfo amount={rideStatus?.result?.faireDetail?.estimatedFare || 0} />
            </View>
          </SectionContainer>
        }
      <PowerdBy />
      </View>
    </View>
  );
};

export default LocationDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  innerContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
    borderTopRightRadius: 26,
    borderTopLeftRadius: 26,
    backgroundColor: '#F8F8F8',
    marginTop: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
  },
  heading: { fontSize: 16, fontWeight: '600', color: '#000', marginBottom: 16 },
  paymentSection: { marginTop: 16 },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 16,
  },
});

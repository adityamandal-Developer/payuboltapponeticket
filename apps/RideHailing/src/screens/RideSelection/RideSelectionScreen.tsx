import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import RouteIcon from '../../assets/icons/RouteIcon';
import AppButton from '../../components/common/AppButton';
import RideOptionsSection from '../../components/common/RideOptionsSection';
import ScreenHeader from '../../components/common/ScreenHeader';
import { AuthScreens, AuthStackNavigationProp, AuthStackRouteProp } from '../../navigation/AuthStack';
import MapComponent from './MapComponent';
import FindingDriver from '../../components/common/Loading/FindingDriver';
import { useSelectRide } from '../../services/ride/rideSelect/hooks';
import EventManager from '../../utils/EventManager';
import { formatCords } from '../../utils/formatCords';
import { GetRideProvidersApiResponse } from '../../services/ride/providers/types';
import ErrorState from '../../components/common/ErrorState/ErrorState';
import { getDrivingDistance } from '../../services/google/getDrivingDistance';
import { formatDistance } from '../../utils/formatDistance';
import PowerdBy from '../../components/common/PowerdBy';

const RideSelectionScreen = () => {
  const { reset, goBack, navigate } = useNavigation<AuthStackNavigationProp>();
  const { params } = useRoute<AuthStackRouteProp<AuthScreens.RideSelectionScreen>>();
  const [distance, setDistance] = useState<string | null>(null);
  const { latitude: pickupLatitude, longitude: pickupLongitude } = formatCords(params.pickup_address);
  const { latitude: dropoffLatitude, longitude: dropoffLongitude } = formatCords(params.dropoff_address);

  const [selectedRide, setSelectedRide] = useState<{
    name: string;
    bpp_id: string;
    providerId: string;
    itemId: string;
    price: string;
    vehicleCategory: string;
    updatedCategory: string;
  } | null>(null);
  const { mutate, loading, error, title } = useSelectRide();

  const logRideErrorEvent = (eventName: string) => {

    EventManager.trackEvent(eventName, {
      timestamp: new Date().toISOString(),
      SNP: selectedRide?.name || 'N/A',
      pickupAddress: params.pickup_address || 'N/A',
      pickup_lat: pickupLatitude,
      pickup_long: pickupLongitude,
      dropAddress: params.dropoff_address || 'N/A',
      drop_lat: dropoffLatitude,
      drop_long: dropoffLongitude,
    });
  };

  const handleOnClickRide = (vehicle: GetRideProvidersApiResponse['result']['vehicles'][number], item: GetRideProvidersApiResponse['result']['vehicles'][number]['items'][number]) => {
    setSelectedRide({
      name: item.name,
      bpp_id: item.bpp_id,
      providerId: item.providerId,
      itemId: item.itemId,
      price: item.price.value,
      vehicleCategory: vehicle.category,
      updatedCategory: vehicle.updatedCategory
    })
  }

  const onSelectRide = () => {
    if (!selectedRide) return;


    // ✅ Event 1: Vehicle Type Selected
    EventManager.trackEvent('Vehicle_Type_Selected', {
      vehicle_type: selectedRide.vehicleCategory,
      SNP: selectedRide.name || 'Unknown',
    });

    // ✅ Event 2: Book CTA Clicked
    EventManager.trackEvent('Book_CTA_Clicked', {
      SNP: selectedRide.name || 'Unknown',
      pickup_address: params.pickup_address || '',
      pickup_lat: pickupLatitude || '',
      pickup_long: pickupLongitude || '',
      drop_address: params.dropoff_address || '',
      drop_lat: dropoffLatitude || '',
      drop_long: dropoffLongitude || '',
    });

    const payload = {
      bpp_id: selectedRide.bpp_id,
      transaction_id: params.transaction_id,
      selectedProvider: selectedRide.providerId,
      selectedItems: [selectedRide.itemId],
    };

    mutate(payload, (response) => {
      if (response.result?.OrderId) {
        reset({
          routes: [
            {
              name: AuthScreens.RideStack,
              params: { orderId: response.result.OrderId },
            },
          ],
        });
      }
    });
  };

  useEffect(() => {
    setSelectedRide({
      bpp_id: params.vehicles[0].items[0].bpp_id,
      name: params.vehicles[0].items[0].name,
      itemId: params.vehicles[0].items[0].itemId,
      price: params.vehicles[0].items[0].price.value,
      vehicleCategory: params.vehicles[0].category,
      providerId: params.vehicles[0].items[0].providerId,
      updatedCategory: params.vehicles[0].updatedCategory
    })

    getDrivingDistance(params.pickup_cordinates, params.dropoff_cordinates)
      .then((data) => {
        setDistance(formatDistance(data.meters));
      })
  }, [])
  return (
    <View style={styles.container}>
      <MapComponent />

      {/* ✅ Show loader while confirming ride */}
      <View style={styles.innerContainer}>
        {!!loading
          ?
          <FindingDriver
            vehicleType={
              selectedRide?.updatedCategory === 'AUTO RICKSHAW'
                ? 'auto'
                : selectedRide?.updatedCategory === 'CAB'
                  ? 'car'
                  : selectedRide?.updatedCategory === 'TWO WHEELER'
                    ? 'bike'
                    : 'default'
            }
            loadingText={
              selectedRide?.updatedCategory === 'AUTO RICKSHAW'
                ? 'Confirming Auto Rickshaw...'
                : selectedRide?.updatedCategory === 'CAB'
                  ? 'Confirming Car Ride...'
                  : selectedRide?.updatedCategory === 'TWO WHEELER'
                    ? 'Confirming Bike Ride...'
                    : 'Confirming Ride...'
            }
            showPowerdBy
          />
          :
          !!error
            ?
            <ErrorState
              title={title}
              message={error}
              onButtonPress={() => {
                navigate(AuthScreens.LocationSelectionScreen)
              }}
              additionalDataForEvents={{
                pickupCordinates: params.pickup_cordinates,
                  pickupAddress: params.pickup_address,
                  dropoffCordinates: params.dropoff_cordinates,
                  dropoffAddress: params.dropoff_address
              }}
            />
            :
            <>
              <ScreenHeader
                title="Select your ride"
                showBackButton={true}
                onBackPress={() => goBack()}
                rightComponent={
                  !!distance
                    ?
                    <View style={styles.distanceRow}>
                      <RouteIcon size={16} color="#7C7C7C" />
                      <Text style={styles.text}>{distance}</Text>
                    </View>
                    :
                    null
                }
              />

              <FlatList
                data={params.vehicles}
                keyExtractor={(item) => item.category}
                renderItem={({ item }) => (
                  <RideOptionsSection
                    title={item.category}
                    vehicle={item}
                    selectedItem={selectedRide}
                    onSelect={handleOnClickRide}
                  />
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 16, gap: 16 }}
                style={{ maxHeight: 350 }}
              />
            </>}
      </View>

      {!loading && !error && <View style={styles.footer}>
        <AppButton
          title="Confirm Ride"
          onPress={onSelectRide}
          variant="primary"
          loading={loading}
          disabled={!selectedRide}
        />
      </View>}
      {!loading && !error && <PowerdBy />}
    </View>
  );
};

export default RideSelectionScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  innerContainer: {
    paddingHorizontal: 16,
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
  distanceRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  text: { fontSize: 12, fontWeight: '500', color: '#7C7C7C' },
  footer: {
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
});

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region, UserLocationChangeEvent } from 'react-native-maps';
import { useLocationSelectionContext } from '../../context/LocationSelectionContext';
import { reverseGeocode } from '../../services/google/reverseGeocode';
import PinIcon from '../../assets/icons/PinIcon';
import LocationIcon from '../../assets/icons/LocationIcon';
import { useIsKeyboardVisible } from '../../hooks/useIsKeyboardVisible';
import EventManager from '../../utils/EventManager';

const DEFAULT_REGION = {
  latitude: 28.6139,
  longitude: 77.2090,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

const EPS = 1e-5;

const MapComponent = () => {
  const { loading, pickupCordinates, setPickupCordinates, hasCenteredRef, setPickupAddress, selectedInput, dropoffCordinates, setDropoffCordinates, setDropoffAddress } = useLocationSelectionContext();
  const isKeyboardVisible = useIsKeyboardVisible();
  const mapRef = useRef<MapView | null>(null);
  const lastCenterRef = useRef<{ lat: number; lng: number } | null>(null);
  const geocodeDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const usedUserLocOnceRef = useRef(false);
  const [isMapMoving, setIsMapMoving] = useState(false);

  const pickupLatLng = useMemo(() => {
    if (!pickupCordinates) return null;

    if ('latitude' in pickupCordinates && 'longitude' in pickupCordinates) {
      return {
        latitude: Number(pickupCordinates.latitude),
        longitude: Number(pickupCordinates.longitude),
      };
    }
    return null;
  }, [pickupCordinates]);

  const dropoffLatLng = useMemo(() => {
    if (!dropoffCordinates) return null;

    if ('latitude' in dropoffCordinates && 'longitude' in dropoffCordinates) {
      return {
        latitude: Number(dropoffCordinates.latitude),
        longitude: Number(dropoffCordinates.longitude),
      };
    }
    return null;
  }, [dropoffCordinates]);

  useEffect(() => {
    const target = selectedInput === 'pickup' ? pickupLatLng : dropoffLatLng;
    if (target && mapRef.current && !hasCenteredRef.current) {
      hasCenteredRef.current = true;
      mapRef.current.animateToRegion({ ...target, latitudeDelta: isKeyboardVisible ? 0.001 : 0.01, longitudeDelta: isKeyboardVisible ? 0.001 : 0.01 }, 350);
    }
  }, [pickupLatLng, dropoffLatLng, hasCenteredRef, selectedInput]);

  const initialRegion = useMemo(
    () =>
      pickupLatLng
        ? { ...pickupLatLng, latitudeDelta: 0.01, longitudeDelta: 0.01 }
        : DEFAULT_REGION,
    [pickupLatLng]
  );

  const onRegionChangeComplete = useCallback((r: Region) => {
    setIsMapMoving(false);
    if (loading) return;
    const prev = lastCenterRef.current;
    if (prev && Math.abs(prev.lat - r.latitude) < EPS && Math.abs(prev.lng - r.longitude) < EPS) return;
    lastCenterRef.current = { lat: r.latitude, lng: r.longitude };
    if (selectedInput === 'pickup') {
      setPickupCordinates({ latitude: r.latitude, longitude: r.longitude });
    } else if (selectedInput === 'dropoff') {
      setDropoffCordinates({ latitude: r.latitude, longitude: r.longitude });
    }
    if (geocodeDebounceRef.current) clearTimeout(geocodeDebounceRef.current);
    geocodeDebounceRef.current = setTimeout(() => {
      reverseGeocode({ latitude: r.latitude, longitude: r.longitude })
        .then((address) => {
          if (selectedInput === 'pickup') {
            setPickupAddress(address)
            EventManager.trackEvent('Pickup_pin_move', {
              latitude: r.latitude,
              longitude: r.longitude,
              address
            });
          } else if (selectedInput === 'dropoff') {
            setDropoffAddress(address)
            EventManager.trackEvent('Drop_pin_move', {
              latitude: r.latitude,
              longitude: r.longitude,
              address
            });
          };
        })
        .catch(() => { });
    }, 250);
  }, [
    selectedInput,
    setPickupCordinates,
    setDropoffCordinates,
    setPickupAddress,
    setDropoffAddress,
    loading
  ]);

  const onUserLocationChange = useCallback((e: UserLocationChangeEvent) => {
    const c = e.nativeEvent.coordinate;
    if (c?.latitude && c?.longitude && !usedUserLocOnceRef.current && !pickupLatLng) {
      usedUserLocOnceRef.current = true;
      setPickupCordinates({ latitude: c.latitude, longitude: c.longitude });
      geocodeDebounceRef.current = setTimeout(() => {
        reverseGeocode({ latitude: c.latitude, longitude: c.longitude })
          .then((address) => {
            setPickupAddress(address);
          })
          .catch(() => { });
      }, 250);
    }
  }, []);

  return (
    <View style={styles.root}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={initialRegion}
        provider={PROVIDER_GOOGLE}
        onRegionChange={() => {
          if (!loading) setIsMapMoving(true);
        }}
        onRegionChangeComplete={onRegionChangeComplete}
        showsUserLocation
        showsMyLocationButton
        onUserLocationChange={onUserLocationChange}
      >
        {pickupLatLng && !isMapMoving && (
          <Marker
            coordinate={pickupLatLng}
            title="Pickup"
            children={<PinIcon />}
          />
        )}
        {dropoffLatLng && !isMapMoving && (
          <Marker
            coordinate={dropoffLatLng}
            title="Dropoff"
            children={<LocationIcon size={36} />}
          />
        )}
      </MapView>
      {isMapMoving && <View style={styles.pinDropCenter}>
        {selectedInput === 'pickup' ? <PinIcon /> : <LocationIcon size={36} />}
      </View>}
    </View>
  );
};

export default MapComponent;

const styles = StyleSheet.create({
  root: { flex: 1, position: 'relative', minHeight: 20 },
  pinDropCenter: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -18 }, { translateY: -36 }],
    justifyContent: 'center',
    alignItems: 'center',
  }
});
import { Image, StyleSheet, View } from 'react-native'
import React, { useEffect, useMemo, useRef } from 'react'
import MapView, { LatLng, Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps'
import { useRideStatusContext } from '../../context/RideStatusContext'
import { computeRoutePolylineAndCoords } from '../../services/google/getPolyline'
import { formatCords } from '../../utils/formatCords'
import { useRideTrack } from '../../services/ride/track/hooks'
import PinIcon from '../../assets/icons/PinIcon'
import LocationIcon from '../../assets/icons/LocationIcon'
import TaxiIcon from '../../assets/icons/TaxiIcon'
import { SvgUri } from 'react-native-svg'

const MapComponent = () => {

  const { rideStatus } = useRideStatusContext();
  const [currentLocation, setCurrentLocation] = React.useState<LatLng | null>(null);
  const { mutate } = useRideTrack();
  const [driverWayPoints, setDriverWayPoints] = React.useState<LatLng[]>([]);

  const mapRef = useRef<MapView>(null);

  const pickupCords = useMemo(() => {
    if (rideStatus?.result?.tripDetail?.startlocation?.gps) return formatCords(rideStatus?.result?.tripDetail?.startlocation?.gps);
    return null;
  }, [rideStatus?.result?.tripDetail?.startlocation?.gps]);

  const dropCords = useMemo(() => {
    if (rideStatus?.result?.tripDetail?.endlocation?.gps) return formatCords(rideStatus?.result?.tripDetail?.endlocation?.gps);
    return null;
  }, [rideStatus?.result?.tripDetail?.endlocation?.gps]);

  const liveLiction = useMemo(() => {
    if (currentLocation) return currentLocation;
    return null;
  }, [currentLocation])

  useEffect(() => {
    if (liveLiction && dropCords && (rideStatus?.result?.RideState === "RIDE_STARTED" || rideStatus?.result?.RideState === "RIDE_ENDED")) {
      computeRoutePolylineAndCoords({ pickup: liveLiction, drop: dropCords }).then(res => {
        if (res.coords) {
          setDriverWayPoints(res.coords);
        }
      });
    } else if (liveLiction && pickupCords) {
      computeRoutePolylineAndCoords({ pickup: liveLiction, drop: pickupCords }).then(res => {
        if (res.coords) {
          setDriverWayPoints(res.coords);
        }
      });
    }

  }, [liveLiction, pickupCords, dropCords, rideStatus?.result?.RideState]);


  const allForFit = useMemo(() => {
    const arr: LatLng[] = [];
    if (currentLocation) arr.push(currentLocation);
    return arr;
  }, [currentLocation, pickupCords, dropCords]);

  const initialRegion = useMemo(() => {
    const center = allForFit[0] ?? { latitude: 20, longitude: 78 }; // fallback: India center-ish
    return {
      latitude: center.latitude,
      longitude: center.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    };
  }, [allForFit, currentLocation, liveLiction]);

  useEffect(() => {
    if (!mapRef.current || allForFit.length === 0) return;
    if (allForFit.length === 1) {
      mapRef.current.animateCamera({ center: allForFit[0], zoom: 18 }, { duration: 500 });
    } else {
      mapRef.current.fitToCoordinates(allForFit, {
        edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
        animated: true,
      });
    }
  }, [allForFit]);

  useEffect(() => {
    const orderId = rideStatus?.result?.OrderId ?? '';
    if (!orderId) return;

    let stop = false;

    if (rideStatus?.result?.OrderStatus?.toLowerCase() === "completed" || rideStatus?.result?.OrderStatus?.toLowerCase() === "cancelled") {
      stop = true;
    }

    const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    const runOnce = () =>
      new Promise<void>((resolve) => {
        mutate({ orderId }, (res) => {
          if (res?.result?.currentLocation) {
            setCurrentLocation(formatCords(res.result.currentLocation));
          }
          resolve();
        });
      });

    (async () => {
      while (!stop) {
        await runOnce();
        await delay(10_000);
      }
    })();

    return () => {
      stop = true;
    };
  }, [rideStatus?.result?.OrderId, rideStatus?.result?.OrderStatus]);


  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        showsUserLocation
        initialRegion={initialRegion}
      >
        {!!driverWayPoints.length && <Polyline coordinates={driverWayPoints} strokeWidth={4} strokeColor='#014DDE' />}
        {!!pickupCords && <Marker coordinate={pickupCords} pinColor='green' title='Pickup Location' children={<PinIcon />} />}
        {!!dropCords && <Marker coordinate={dropCords} pinColor='red' title='Dropoff Location' children={<LocationIcon size={36} />} />}
        {!!liveLiction && <Marker coordinate={liveLiction} pinColor='black' title='Driver Location' children={!!rideStatus?.result?.vehicleImagePin ?
          <View style={{ width: 24, height: 24 }}>
            <SvgUri
              uri={rideStatus?.result?.vehicleImagePin}
              width={24}
              height={24}
            />
          </View>
          :
          <TaxiIcon />} />}

      </MapView>
    </View>
  )
}

export default MapComponent;

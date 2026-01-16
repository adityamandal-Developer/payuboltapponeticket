import { StyleSheet, View } from 'react-native'
import React, { useEffect, useMemo, useRef } from 'react'
import MapView, { LatLng, Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps'
import { computeRoutePolylineAndCoords } from '../../services/google/getPolyline'
import PinIcon from '../../assets/icons/PinIcon'
import LocationIcon from '../../assets/icons/LocationIcon'
import { useRideStatusContext } from '../../context/RideStatusContext'
import { formatCords } from '../../utils/formatCords'

const MapComponent = () => {
    const {rideStatus} = useRideStatusContext();

    const pickupCordinates = formatCords(rideStatus?.result?.tripDetail?.startlocation?.gps || '');
    const dropoffCordinates = formatCords(rideStatus?.result?.tripDetail?.endlocation?.gps || '');

    const mapRef = useRef<MapView>(null);
    const [waypointCoords, setWaypointCoords] = React.useState<LatLng[]>([]);

    const getPolylineCoords = async() => {
        if(pickupCordinates && dropoffCordinates){
            await computeRoutePolylineAndCoords({pickup: pickupCordinates, drop: dropoffCordinates}).then((res) => {
                const {coords} = res;
                setWaypointCoords(coords);
            });
        }
    }

    useEffect(() => {
        getPolylineCoords();
    }, [pickupCordinates.latitude, pickupCordinates.longitude, dropoffCordinates.latitude, dropoffCordinates.longitude]);

    const allForFit = useMemo(() => {
        const arr: LatLng[] = [];
        if (waypointCoords.length) arr.push(...waypointCoords);
        return arr;
    }, [waypointCoords]);

    const initialRegion = useMemo(() => {
        const center = allForFit[0] ?? { latitude: 20, longitude: 78 }; // fallback: India center-ish
        return {
            latitude: center.latitude,
            longitude: center.longitude,
            latitudeDelta: 0.5,
            longitudeDelta: 0.5,
        };
    }, [allForFit]);

    useEffect(() => {
        if (!mapRef.current || allForFit.length === 0) return;
        if (allForFit.length === 1) {
            mapRef.current.animateCamera({ center: allForFit[0], zoom: 12 }, { duration: 500 });
        } else {
            mapRef.current.fitToCoordinates(allForFit, {
                edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
                animated: true,
            });
        }
    }, [allForFit]);


    return (
        <View style={{ flex: 1 }}>

            <MapView
                ref={mapRef}
                style={StyleSheet.absoluteFill}
                provider={PROVIDER_GOOGLE}
                showsUserLocation
                initialRegion={initialRegion}
                onLayout={() => {
                    if (mapRef.current && allForFit.length > 1) {
                        mapRef.current.fitToCoordinates(allForFit, {
                            edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
                            animated: true,
                        });
                    }
                }}
            >
                {waypointCoords.length > 0 && (
                    <Polyline coordinates={waypointCoords} strokeWidth={4} strokeColor='#014DDE' />
                )}
                {!!pickupCordinates && <Marker identifier="pickup" coordinate={pickupCordinates} title="Pickup" children={<PinIcon />} />}
                {!!dropoffCordinates && <Marker identifier="dropoff" coordinate={dropoffCordinates} title="Dropoff" children={<LocationIcon size={36} />} />}
            </MapView>
        </View>
    )
}

export default MapComponent

const styles = StyleSheet.create({})
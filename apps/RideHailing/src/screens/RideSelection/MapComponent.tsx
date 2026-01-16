import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useMemo, useRef } from 'react'
import MapView, { LatLng, Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps'
import { useRoute } from '@react-navigation/native'
import { AuthScreens, AuthStackRouteProp } from '../../navigation/AuthStack'
import { computeRoutePolylineAndCoords } from '../../services/google/getPolyline'
import PinIcon from '../../assets/icons/PinIcon'
import LocationIcon from '../../assets/icons/LocationIcon'
import { formatCords } from '../../utils/formatCords'

const MapComponent = () => {
    const { params } = useRoute<AuthStackRouteProp<AuthScreens.RideSelectionScreen>>();
    const pickupCordinates = formatCords(params.pickup_cordinates);
    const dropoffCordinates = formatCords(params.dropoff_cordinates);
    const mapRef = useRef<MapView>(null);
    const [waypointCoords, setWaypointCoords] = React.useState<LatLng[]>([]);

    const getPolylineCoords = async () => {
        await computeRoutePolylineAndCoords({ pickup: pickupCordinates ?? { latitude: 0, longitude: 0 }, drop: dropoffCordinates ?? { latitude: 0, longitude: 0 } }).then((res) => {
            const { coords } = res;
            setWaypointCoords(coords);
        });
    }

    useEffect(() => {
        getPolylineCoords();
    }, []);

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
                {!!pickupCordinates && <Marker coordinate={pickupCordinates} title="Pickup" children={<PinIcon />} />}
                {!!dropoffCordinates && <Marker coordinate={dropoffCordinates} title="Dropoff" children={<LocationIcon size={36} />} />}
            </MapView>
        </View>
    )
}

export default MapComponent

const styles = StyleSheet.create({})
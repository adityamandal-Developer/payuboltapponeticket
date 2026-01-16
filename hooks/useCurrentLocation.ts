import { useState, useEffect, useCallback, useRef } from 'react';
import { Platform } from 'react-native';
import Geolocation, {
    GeolocationResponse,
    GeolocationError
} from '@react-native-community/geolocation';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { consoleFunc } from '../utils/consoleFunc';

interface LocationState {
    latitude: number | null;
    longitude: number | null;
    error: string | null;
    loading: boolean;
    accuracy?: number;
    timestamp?: number;
}

interface UseCurrentLocationOptions {
    enableHighAccuracy?: boolean;
    timeout?: number;
    maximumAge?: number;
    distanceFilter?: number;
    maxRetries?: number;
}

const defaultOptions: UseCurrentLocationOptions = {
    enableHighAccuracy: true,
    timeout: 10000, // Increased timeout
    maximumAge: 0,
    distanceFilter: 0,
    maxRetries: 2
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
let cachedLocation: LocationState | null = null;
let lastPermissionCheck: number | null = null;
let lastPermissionResult: string | null = null;

export const useCurrentLocation = (options: UseCurrentLocationOptions = {}) => {
    const [locationState, setLocationState] = useState<LocationState>(() => {
        if (cachedLocation && Date.now() - (cachedLocation.timestamp || 0) < CACHE_DURATION) {
            return { ...cachedLocation, loading: false };
        }
        return {
            latitude: null,
            longitude: null,
            error: null,
            loading: true
        };
    });

    const isMounted = useRef(true);
    const hasInitialized = useRef(false);
    const activeRequests = useRef<number>(0);
    const retries = useRef(0);
    const locationResolved = useRef(false);

    const mergedOptions = { ...defaultOptions, ...options };

    const updateLocationState = useCallback((newState: Partial<LocationState>) => {
        if (!isMounted.current) return;

        setLocationState(prev => {
            const updated = { ...prev, ...newState };
            if (JSON.stringify(prev) === JSON.stringify(updated)) {
                return prev;
            }
            if (updated.latitude && updated.longitude) {
                cachedLocation = { ...updated, timestamp: Date.now() };
            }
            return updated;
        });
    }, []);

    const checkLocationPermission = useCallback(async () => {
        const permission = Platform.OS === 'ios'
            ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
            : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

        const result = await check(permission);
        return result;
    }, []);

    const getLocation = useCallback(() => {
        if (!isMounted.current) return;

        Geolocation.setRNConfiguration({
            skipPermissionRequests: false,
            authorizationLevel: 'whenInUse',
            locationProvider: 'auto'
        });

        const successCallback = (position: GeolocationResponse) => {
            if (!isMounted.current || locationResolved.current) return;

            locationResolved.current = true;

            const { latitude, longitude, accuracy } = position.coords;

            updateLocationState({
                latitude,
                longitude,
                accuracy,
                timestamp: Date.now(),
                error: null,
                loading: false
            });

            activeRequests.current = 0;
        };

        const errorCallback = (error: GeolocationError) => {
            if (!isMounted.current || locationResolved.current) return;

            consoleFunc('Location error:', error);
            activeRequests.current--;

            if (retries.current < (mergedOptions.maxRetries || 1)) {
                retries.current++;
                consoleFunc(`Retrying location fetch (${retries.current})...`);

                Geolocation.getCurrentPosition(
                    successCallback,
                    errorCallback,
                    mergedOptions
                );
                setLocationState(locationState => {
                    return { ...locationState, loading: false }
                })
                return;
            }

            if (activeRequests.current === 0) {
                updateLocationState({
                    error: `Failed to get location: ${error.message}`,
                    loading: false
                });
            }
        };

        const strategies = [
            { ...mergedOptions, enableHighAccuracy: false },
            { ...mergedOptions, enableHighAccuracy: true }
        ];

        activeRequests.current = strategies.length;

        strategies.forEach(strategy => {
            try {
                Geolocation.getCurrentPosition(
                    successCallback,
                    errorCallback,
                    strategy
                );
            } catch (err: any) {
                consoleFunc('getCurrentPosition threw error', err);
                updateLocationState({
                    error: `Exception: ${err.message || err}`,
                    loading: false
                });
            }
        });
    }, [updateLocationState, mergedOptions]);

    useEffect(() => {
        isMounted.current = true;
        activeRequests.current = 0;
        locationResolved.current = false;
        retries.current = 0;

        if (!hasInitialized.current) {
            hasInitialized.current = true;

            const initializeLocation = async () => {
                const permissionResult = await checkLocationPermission();

                if (permissionResult === RESULTS.GRANTED) {
                    getLocation();
                } else {
                    updateLocationState({
                        error: 'Location permission denied',
                        loading: false
                    });
                }
            };

            initializeLocation();
        }

        return () => {
            isMounted.current = false;
        };
    }, [options, checkLocationPermission, getLocation, updateLocationState]);

    return locationState;
};

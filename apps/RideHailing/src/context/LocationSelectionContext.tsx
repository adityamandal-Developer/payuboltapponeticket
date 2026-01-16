import { createContext, Dispatch, SetStateAction, useContext, useEffect, useRef, useState } from "react";
import { LatLng } from "react-native-maps";
import { useRequestRideProviders } from "../services/ride/providers/hooks";
import { GetRideProvidersApiPayload, GetRideProvidersApiResponse } from "../services/ride/providers/types";

interface LocationSelectionContextProps {
    pickupCordinates: LatLng | null;
    setPickupCordinates: Dispatch<SetStateAction<LatLng | null>>;
    pickupAddress: string;
    setPickupAddress: Dispatch<SetStateAction<string>>;
    dropoffCordinates: LatLng | null;
    setDropoffCordinates: Dispatch<SetStateAction<LatLng | null>>;
    dropoffAddress: string;
    setDropoffAddress: Dispatch<SetStateAction<string>>;
    hasCenteredRef: React.MutableRefObject<boolean>;
    selectedInput: 'pickup' | 'dropoff';
    setSelectedInput: Dispatch<SetStateAction<'pickup' | 'dropoff'>>;
    mutate: (payload: GetRideProvidersApiPayload, onResponse?: (data: GetRideProvidersApiResponse) => void) => Promise<void>,
            loading: boolean;
    error: string | null;
    title: string | null;
}

const LocationSelectionContext = createContext<LocationSelectionContextProps | undefined>(undefined);

interface props {
    children: React.ReactNode;
}

export const LocationSelectionProvider = ({ children }: props) => {

    const [pickupCordinates, setPickupCordinates] = useState<LatLng | null>(null);
    const [pickupAddress, setPickupAddress] = useState<string>('');
    const [dropoffCordinates, setDropoffCordinates] = useState<LatLng | null>(null);
    const [dropoffAddress, setDropoffAddress] = useState<string>('');
    const [selectedInput, setSelectedInput] = useState<'pickup' | 'dropoff'>('pickup');
    const hasCenteredRef = useRef(false);
    const { mutate, loading, title, error } = useRequestRideProviders();

    return (
        <LocationSelectionContext.Provider value={{
            pickupCordinates, setPickupCordinates,
            pickupAddress, setPickupAddress,
            dropoffCordinates, setDropoffCordinates,
            dropoffAddress, setDropoffAddress,
            hasCenteredRef,
            selectedInput, setSelectedInput,
            mutate,
            error,
            title,
            loading
        }}>
            {children}
        </LocationSelectionContext.Provider>
    )
}

export const useLocationSelectionContext = () => {
    const context = useContext(LocationSelectionContext);
    if (!context) {
        throw new Error('useLocationSelectionContext must be used within a LocationSelectionProvider');
    }
    return context;
};
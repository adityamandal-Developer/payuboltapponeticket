import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { useFetchCurrectCity } from "../../../services/apis/city/hooks";
import { CurrectCityApiResponse } from "../../../services/apis/city/types";
import { useCurrentLocation } from "../../../hooks/useCurrentLocation";
import { useMutateFindNearestStation } from "../../../services/apis/metro/stations/hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { MetroWithTabsScreens, MetroWithTabsStackNavigationProp, MetroWithTabsStackRouteProp } from "../../../navigation/metro/MetroWithTabsStack";
import { useFetchGetRecentTransactions } from "../../../services/apis/transaction/hooks";
import { GetRecentTransactionsApiResponse } from "../../../services/apis/transaction/types";
import { InfiniteData } from "@tanstack/react-query";

interface SelectedStationsContextProps {
    loading: boolean;
    setLoading: Dispatch<SetStateAction<boolean>>;
    currentCity: CurrectCityApiResponse | undefined;
    currentCityLoading: boolean;
    locationLoading: boolean;
    findNearestStationLoading: boolean;
    recentTransactions: InfiniteData<GetRecentTransactionsApiResponse, unknown> | undefined;
}

const SelectedStationsContext = createContext<SelectedStationsContextProps | undefined>(undefined);

interface props {
    children: React.ReactNode;
}

export const SelectedStationsProvider = ({ children }: props) => {
    const [loading, setLoading] = useState(true);
    const { setParams } = useNavigation<MetroWithTabsStackNavigationProp<MetroWithTabsScreens.SelectStations>>();
    const { params } = useRoute<MetroWithTabsStackRouteProp<MetroWithTabsScreens.SelectStations>>();
    const { data: currentCity, isLoading: currentCityLoading } = useFetchCurrectCity({});
    const { data: recentTransactions, isPending: recentTransactionsLoading } = useFetchGetRecentTransactions({
        cityCode: currentCity?.cityCode || ''
    });

    const { latitude, longitude, loading: locationLoading } = useCurrentLocation({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
        distanceFilter: 0,
        maxRetries: 2
    });

    const { mutateAsync: findNearestStation, isPending: findNearestStationLoading } = useMutateFindNearestStation(
        (data) => {
            setParams({
                from: data?.station?.station_name,
                to: params?.to
            })
        },
        () => {}
    );

    useEffect(() => {
        if (latitude && longitude && currentCity?.cityCode) {
            findNearestStation({ cityCode: currentCity.cityCode, latitude, longitude })
        }
    }, [latitude, longitude, currentCity?.cityCode])

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (
                currentCityLoading ||
                locationLoading ||
                findNearestStationLoading ||
                recentTransactionsLoading
            ) {
                setLoading(true);
            } else {
                setLoading(false);
            }
        }, 100); // Adjust to 100-200ms if needed

        return () => clearTimeout(timeout);
    }, [currentCityLoading, locationLoading, findNearestStationLoading, recentTransactionsLoading]);


    return (
        <SelectedStationsContext.Provider value={{
            loading, setLoading,
            currentCity, currentCityLoading,
            locationLoading,
            findNearestStationLoading,
            recentTransactions
        }}>
            {children}
        </SelectedStationsContext.Provider>
    )
}

export const useSelectedStationsContext = () => {
    const context = useContext(SelectedStationsContext);
    if (!context) {
        throw new Error('useSelectedStationsContext must be used within a SelectedStationsProvider');
    }
    return context;
};
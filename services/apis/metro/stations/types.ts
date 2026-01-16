// GET METRO STATIONS
export type GetMetroStationsApiPayload = {
    cityCode: string;
    mapId?: string;
}
export type GetMetroStationsApiResponse = {
    status: 'success' | 'error';
    message: string;
    is_active: boolean;
    operatingHours: {
        start: string,
        end: string
    },
    stations: {
        name: string;
        lineColor: string[];
    }[];
}

// FIND NEAREST STATION
export type FindNearestStationApiPayload = {
    cityCode: string;
    latitude: number;
    longitude: number;
}
export type FindNearestStationApiResponse = {
    status: 'success' | 'error';
    message: string;
    station: {
        station_name: string;
        gps: string;
        distanceInKm: number;
    }
}
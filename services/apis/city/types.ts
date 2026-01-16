// ALL CITIES
export type AllCitiesApiPayload = {

};
export type AllCitiesApiResponse = {
    status: 'success' | 'error';
    message: string;
    cities: {
        _id: string;
        name: string;
        description: string;
        cityCode: string;
        image: string;
        metroCancellation: boolean;
        is_active: boolean;
        operatingHours: {
            start: string;
            end: string;
        };
        gps: {
            latitude: any;
            longitude: any;
        };
    }[];
};

// ALL CITIES
export type AllCityLinesApiPayload = {

};
export type AllCityLinesApiResponse = {
    status: 'success' | 'error';
    message: string;
    lines: {
        _id: string;
        name: string;
        cityCode: string;
        image: string;
        metroCancellation: boolean;
    }[];
};

// SELECT CITY
export type SelectCityApiPayload = {
    cityCode: string;
};
export type SelectCityApiResponse = {
    status: 'success' | 'error';
    message: string;
};

// CURRECT CITY
export type CurrectCityApiPayload = {
    latitude?: number;
    longitude?: number;
};
export type CurrectCityApiResponse = {
    status: 'success' | 'error';
    message: string;
    currectCity: string;
    cityCode: string;
};
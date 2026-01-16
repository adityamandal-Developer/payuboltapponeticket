import { SERVER_URL } from "../utils/env";

export const basePath = SERVER_URL;

// AUTH
export const loginUserApiPath = `${basePath}/auth/sdkLogin`;
export const setFcmTokenApiPath = `${basePath}/auth/setFcmToken`;

// <------------------------------------- RIDE ---------------------------->
// PROVIDERS
export const getRideProvidersApiPath = `${basePath}/client/search`;
// Select call
export const rideSelectApiPath = `${basePath}/client/select`;

export const rideStatusApiPath = `${basePath}/client/status`;

//CANCEL
export const rideCancelApiPath = `${basePath}/client/cancel`;

// TRACK
export const rideTrackApiPath = `${basePath}/client/track`;

//
export const getOrdersApiPath = `${basePath}/client/getOrders`;
export const getOrderDetailsApiPath = `${basePath}/client/getOrderDetails`;

// ACTIVE ORDER
export const getActiveOrdersApiPath = `${basePath}/client/activeOrder`;
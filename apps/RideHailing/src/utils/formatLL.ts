import { LatLng } from "react-native-maps";

export const formatLL = (ll: LatLng) => `${ll.latitude.toFixed(6)}, ${ll.longitude.toFixed(6)}`;
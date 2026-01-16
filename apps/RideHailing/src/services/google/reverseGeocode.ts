import { LatLng } from "react-native-maps";
import { formatLL } from "../../utils/formatLL";
import { GOOGLE_MAPS_API_KEY } from "../../utils/env";

export const reverseGeocode = async (ll: LatLng): Promise<string> => {
    try {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${ll.latitude},${ll.longitude}&key=${GOOGLE_MAPS_API_KEY}`;
      const res = await fetch(url);
      const json = await res.json();
      const addr = json?.results?.[0]?.formatted_address as string | undefined;
      return addr ?? formatLL(ll);
    } catch {
      return formatLL(ll);
    }
  };
import { LatLng } from "react-native-maps";
import { GOOGLE_MAPS_API_KEY } from "../../utils/env";

export type RouteResult = {
  encoded: string;
  coords: LatLng[];
};

export type ComputeRouteOptions = {
  pickup: LatLng;
  drop: LatLng;
  /** denser polyline (more points). default: false */
  highQuality?: boolean;
  /** traffic aware optimal routing. default: false */
  trafficAware?: boolean;
};

type RoutesApiResponse = {
  routes?: Array<{
    polyline?: {
      encodedPolyline?: string;
      geoJsonLinestring?: GeoJSONLineString;
    };
  }>;
};

export type GeoJSONLineString = {
  type: "LineString";
  /** [lng, lat] order per GeoJSON spec */
  coordinates: [number, number][];
};

/** Google-encoded polyline decoder -> [{lat,lng}, ...] */
export function decodePolyline(encoded: string): LatLng[] {
  let index = 0;
  let lat = 0;
  let lng = 0;
  const path: LatLng[] = [];

  while (index < encoded.length) {
    let result = 0;
    let shift = 0;
    let b: number;

    // latitude
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = (result & 1) ? ~(result >> 1) : (result >> 1);
    lat += dlat;

    // longitude
    result = 0;
    shift = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = (result & 1) ? ~(result >> 1) : (result >> 1);
    lng += dlng;

    path.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
  }
  return path;
}

export async function computeRoutePolylineAndCoords(
  opts: ComputeRouteOptions
): Promise<RouteResult> {
  const url = "https://routes.googleapis.com/directions/v2:computeRoutes";

  const body = {
    origin: { location: { latLng: { latitude: opts.pickup.latitude, longitude: opts.pickup.longitude } } },
    destination: { location: { latLng: { latitude: opts.drop.latitude, longitude: opts.drop.longitude } } },
    travelMode: "DRIVE",
    polylineEncoding: "ENCODED_POLYLINE",
    ...(opts.highQuality ? { polylineQuality: "HIGH_QUALITY" } : {}),
    ...(opts.trafficAware ? { routingPreference: "TRAFFIC_AWARE_OPTIMAL" } : {}),
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": GOOGLE_MAPS_API_KEY!,
      // ask only for what we need
      "X-Goog-FieldMask": "routes.polyline.encodedPolyline",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Routes API error ${res.status}: ${text}`);
  }

  const data = (await res.json()) as RoutesApiResponse;
  const encoded = data.routes?.[0]?.polyline?.encodedPolyline;
  if (!encoded) throw new Error("No route/polyline returned.");
  const coords = decodePolyline(encoded);
  return { encoded, coords };
}
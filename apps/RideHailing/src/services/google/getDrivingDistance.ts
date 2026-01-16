import { GOOGLE_MAPS_API_KEY } from "../../utils/env";

interface DrivingDistanceResult {
  meters: number;
  humanReadable: string;
  durationSeconds: number;
  durationText: string;
}

function buildQueryString(params: Record<string, string>): string {
  return Object.entries(params)
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
    )
    .join("&");
}

export async function getDrivingDistance(
  origin: string,
  destination: string
): Promise<DrivingDistanceResult> {
  try {
    const baseUrl =
      "https://maps.googleapis.com/maps/api/distancematrix/json";

    const queryString = buildQueryString({
      origins: origin,
      destinations: destination,
      key: GOOGLE_MAPS_API_KEY!,
      mode: "driving",
    });

    const url = `${baseUrl}?${queryString}`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status} ${res.statusText}`);
    }

    const data: any = await res.json();

    if (!data.rows?.[0]?.elements?.[0]) {
      throw new Error("Unexpected API response shape");
    }

    const element = data.rows[0].elements[0];

    if (element.status !== "OK") {
      throw new Error("Distance Matrix error: " + element.status);
    }

    return {
      meters: element.distance.value,
      humanReadable: element.distance.text,
      durationSeconds: element.duration.value,
      durationText: element.duration.text,
    };
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Failed to get driving distance:", err.message);
      throw err;
    } else {
      console.error("Failed to get driving distance:", err);
      throw new Error("Unknown error while fetching driving distance");
    }
  }
}
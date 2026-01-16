import { useState } from "react";
import { rideStatusApi } from "./apis";
import { RideStatusApiResponse, RideStatusApiPayload } from "./types";


export const useRideStatus = () => {
  const [loading, setLoading] = useState(false);
  const [dataStatus, setDataStatus] = useState<RideStatusApiResponse | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const mutateStatus = async (
    payload: RideStatusApiPayload,
    onResponse?: (data: RideStatusApiResponse) => void
  ) => {
    setLoading(true);
    setErrorStatus(null);


    try {
      const res = await rideStatusApi(payload);
      if (res.status === "success") {
        setDataStatus(res);
      } else {
        setErrorStatus(res.message || "Error fetching ride status");
      }

      if (onResponse) onResponse(res);
    } catch (e: any) {
      setErrorStatus(e?.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return { mutateStatus, loading, dataStatus, errorStatus };
};
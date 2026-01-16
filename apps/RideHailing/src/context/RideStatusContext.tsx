import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import EventSource, { EventSourceListener } from 'react-native-sse';
import { useRoute } from "@react-navigation/native";
import { basePath } from "../services/apiRoutes";
import { RideScreens, RideStackRouteProp } from "../navigation/RideStack";

type RideStatusResult = {
  OrderId: string;
  OrderStatus: string;
  cancelby: "CONSUMER" | "PROVIDER";
  RideState: string;
  providerId: string;
  finalAmountToPay: any;
  driverDetail: {
    contact: {
      phone: string;
    };
    person: {
      name: string;
    }
    image: string;
  };
  vehicleDetail: {
    make: string;
    model: string;
    registration: string;
    category: string;
    variant: string;
  };
  vehicleImagePin: string;
  vehicleImage: string;
  tripDetail: {
    startlocation: {
      gps: string;
      name: string;
    };
    endlocation: {
      gps: string;
      name: string;
    };
  };
  faireDetail: any;
  Otp: {
    token: string;
    valid_to: string;
  };
  created_at: string;
  updated_at: string;
  __v: number;
};

type RideStatusType = {
  status: string;
  message: string;
  result: RideStatusResult;
};

type RideStatusContextType = {
  rideStatus: RideStatusType | null;
  isLoading: boolean;
  error: string | null;
  title: string | null;
};

const RideStatusContext = createContext<RideStatusContextType | undefined>(
  undefined
);

export const RideStatusProvider = ({ children }: { children: ReactNode }) => {
  const { params: { orderId } } = useRoute<
    RideStackRouteProp<
      RideScreens.LocationDetailScreen | RideScreens.RideConfirmedScreen
    >
  >();

  const [rideStatus, setRideStatus] = useState<RideStatusType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState<string | null>(null);

  useEffect(() => {
    const url = `${basePath}/client/status/${orderId}`;
    const es = new EventSource<'update'>(url);

    const listener: EventSourceListener<'update'> = (event) => {

      if (event.type === "open") {
        // still waiting for first update, keep isLoading = true
      } else if (event.type === "message") {
        console.log("message", event);
      } else if (event.type === "error") {
        const data = JSON.parse(event.message);
        setTitle(data?.message?.title || "There is some issue");
        setError(data?.message?.message || "Uh oh, sorry! No response from nearby riders. Please try again.");
        setIsLoading(false);
      } else if (event.type === "exception") {
        console.error("Error:", event.message, event.error);
        setIsLoading(false);
      } else if (event.type === "update") {
        if (event.data) {
          setError(null);
          setTitle(null);
          const data = JSON.parse(event.data);
          setRideStatus({
            status: "success",
            message: "Ride status updated",
            result: data
          });
          setIsLoading(false);
        }
      }
    };

    es.addEventListener("open", listener);
    es.addEventListener("message", listener);
    es.addEventListener("error", listener);
    es.addEventListener("update", listener);

    return () => {
      es.removeAllEventListeners();
      es.close();
    };
  }, [orderId]);

  return (
    <RideStatusContext.Provider
      value={{ rideStatus, isLoading, error, title }}
    >
      {children}
    </RideStatusContext.Provider>
  );
};

export const useRideStatusContext = () => {
  const context = useContext(RideStatusContext);
  if (!context)
    throw new Error("useRideStatusContext must be used within RideStatusProvider");
  return context;
};

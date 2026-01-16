import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import CarInfoCard from './CabInfo';
import { DriverInfoCard } from './DriverInfo';
import { useRideStatusContext } from '../../../context/RideStatusContext';
import ChevronLeftIcon from '../../../assets/icons/ChevronLeftIcon';
import PowerdBy from '../PowerdBy';

type RideConfirmedCardProps = {
  car: {
    plateNumber: string;
    carDetails: string;
    arrived: boolean;
    variant: string;
    image: string;
  };
  driver: {
    name: string;
    phone: string;
    rating: number;
    image: string;
    otp: string[];
  };
  onCarPress?: () => void;
  onTripDetailsPress?: () => void;
};

const RideConfirmedCard = ({
  car,
  driver,
  onCarPress,
  onTripDetailsPress
}: RideConfirmedCardProps) => {
  const { rideStatus } = useRideStatusContext();
  return (
    <View style={styles.container}>
      {(rideStatus?.result?.OrderStatus !== "CANCELLED" && rideStatus?.result?.cancelby !== 'CONSUMER') && <CarInfoCard
        plateNumber={car.plateNumber}
        carDetails={car.carDetails}
        arrived={car.arrived}
        variant={car.variant}
        image={car.image}
        onPress={() => console.log('Car card pressed')}
      />}
      <DriverInfoCard
        driver={driver}
        onCallPress={onCarPress}
        onTripDetailsPress={onTripDetailsPress}
      />
      <PowerdBy />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F8F8',
    borderTopRightRadius: 26,
    borderTopLeftRadius: 26,
    marginTop: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
  }
});

export default RideConfirmedCard;
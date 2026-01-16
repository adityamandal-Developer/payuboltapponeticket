import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRideStatusContext } from '../../../context/RideStatusContext';
import ErrorState from '../ErrorState/ErrorState';
import { useNavigation } from '@react-navigation/native';
import { AuthScreens, AuthStackNavigationProp } from '../../../navigation/AuthStack';
import { SvgUri } from 'react-native-svg';

type DriverInfoCardProps = {
  driver: {
    name: string;
    rating: number;
    image: string;
    otp: string[];
  };
  onCallPress?: () => void;
  onTripDetailsPress?: () => void;
};

const DriverInfoCard = ({
  driver,
  onCallPress,
  onTripDetailsPress,
}: DriverInfoCardProps) => {
  const { navigate } = useNavigation<AuthStackNavigationProp<AuthScreens.LocationSelectionScreen>>();
  const { rideStatus } = useRideStatusContext();
  return (
    <View style={driverStyles.outerContainer}>
      {
        (rideStatus?.result?.OrderStatus === "CANCELLED" && rideStatus?.result?.cancelby === "PROVIDER")
          ?
          <ErrorState
            title='Uh oh, sorry!'
            message={`Your driver has cancelled the ride.`}
            onButtonPress={() => {
              navigate(AuthScreens.LocationSelectionScreen)
            }}
          />
          :
          <>
            <View style={driverStyles.container}>
              <View style={driverStyles.leftSection}>
                <View style={driverStyles.driverImage}>
                  <SvgUri
                    uri={driver.image}
                    width={48}
                    height={48}
                  />
                </View>
              </View>

              <View style={driverStyles.middleSection}>
                <Text style={driverStyles.nameText}>{driver.name}</Text>
              </View>

              <View style={driverStyles.rightSection}>
                <Text style={driverStyles.rideText}>Start Ride with PIN</Text>
                <View style={driverStyles.otpRow}>
                  {driver.otp.map((digit, index) => (
                    <View key={index} style={driverStyles.otpBox}>
                      <Text style={driverStyles.otpText}>{digit}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Buttons Row */}
            <View style={driverStyles.buttonRow}>
              <TouchableOpacity style={driverStyles.button} onPress={onCallPress}>
                <Text style={driverStyles.callIcon}>📞</Text>
                <Text style={driverStyles.buttonText}>Call Driver</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={driverStyles.button}
                onPress={onTripDetailsPress}>
                <Text style={driverStyles.buttonText}>Trip Details</Text>
              </TouchableOpacity>
            </View>
          </>}
    </View>
  );
};

const driverStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outerContainer: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginHorizontal: 12,
    marginVertical: 20
  },
  leftSection: {
    marginRight: 10,
  },
  driverImage: {
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
  },
  middleSection: {
    flex: 1,
    gap: 2,
    justifyContent: 'center',
  },
  nameText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    padding: 1,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 4,
    maxWidth: 50,
  },
  star: {
    fontSize: 12,
    marginRight: 4,
    color: '#F1CD3A',
  },
  ratingText: {
    fontSize: 12,
    color: '#000000',
    fontWeight: '600',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  rideText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7C7C7C',
    marginBottom: 4,
  },
  otpRow: {
    flexDirection: 'row',
    gap: 4,
  },
  otpBox: {
    width: 24,
    height: 24,
    backgroundColor: '#00ADEF',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 20,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F1F1',
    paddingTop: 10,
    paddingBottom: 12,
    borderRadius: 10,
  },
  callIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  buttonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export { DriverInfoCard };

import React from 'react';
import {
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import TimerIcon from '../../../assets/images/timer.svg';
import { useRideStatusContext } from '../../../context/RideStatusContext';
import { getVehicleImageSvg } from './getVariantImage';
import ChevronLeftIcon from '../../../assets/icons/ChevronLeftIcon';
import { useAppPropsContext } from '../../../context/AppPropsContext';
import { SvgUri } from 'react-native-svg';

type CarInfoCardProps = {
  plateNumber: string;
  carDetails: string;
  arrived?: boolean;
  image: string;
  variant: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

const CarInfoCard = ({
  plateNumber,
  carDetails,
  arrived,
  onPress,
  variant,
  style,
  image
}: CarInfoCardProps) => {

  const { rideStatus } = useRideStatusContext();
  const {onPressBackRideFlow} = useAppPropsContext();

  const imageSource = getVehicleImageSvg(variant);
  const ImageComponent = imageSource;
  return (
    <>
      <View style={styles.blueContainer}>
        <TouchableOpacity style={styles.button} onPress={() => {onPressBackRideFlow && onPressBackRideFlow() }}>
          <ChevronLeftIcon size={20} color="#000000" />
        </TouchableOpacity>
        <View style={styles.timerLeft}>
          {/* <TimerIcon height={20} width={20} /> */}
          <Text style={styles.timerText}>
            {
              rideStatus?.result?.RideState === "RIDE_ENROUTE_PICKUP"
                ?
                "The driver is on the way"
                :
                rideStatus?.result?.RideState === "RIDE_ARRIVED_PICKUP"
                  ?
                  "Driver has arrived"
                  :
                  rideStatus?.result?.RideState === "RIDE_STARTED"
                    ?
                    "Ride has started"
                    :
                    rideStatus?.result?.RideState === "RIDE_ENDED"
                      ?
                      "Ride has ended"
                      :
                      "Driver assigned"
            }
          </Text>
        </View>
        {/* <View>
          {!arrived && <Text style={styles.timerRight}>04 Min</Text>}
        </View> */}
      </View>
      <View style={[styles.container, style]}>
        <View style={styles.leftContainer}>
          <Text style={styles.plateText} numberOfLines={1}>
            {plateNumber}
          </Text>

          <Text style={styles.detailText} numberOfLines={1}>
            {carDetails}
          </Text>
        </View>

        <View style={styles.rightContainer}>
          <View style={{width: 60, height: 60}}>
            <SvgUri
            uri={image}
            width={60}
            height={60}
            />
          </View>
          {/* <ImageComponent height={60} width={60} /> */}
          {/* <Image
            source={imageSource}
            style={styles.carImage}
            /> */}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 18,
    borderTopRightRadius: 26,
    borderTopLeftRadius: 26,
    backgroundColor: '#F8F8F8',
    marginTop: -20,
  },
  leftContainer: {
    flex: 1,
  },
  plateText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
  },
  detailText: {
    fontSize: 12,
    color: '#7C7C7C',
    marginTop: 2,
  },
  rightContainer: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carImage: {
    width: 80,
    height: 40,
    resizeMode: 'contain',
  },
  blueContainer: {
    flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderTopRightRadius: 26,

    borderTopLeftRadius: 26,
    backgroundColor: '#C2EFFF',
    paddingBottom: 30,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
  },
  timerLeft: {
    // marginRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timerText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
  },
  timerRight: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    color: '#014DDE',
    borderWidth: 1,
    borderColor: '#014DDE',
    textAlign: 'center',
    borderRadius: 16,
    fontWeight: '500',
  },
  timerImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  button: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: 'white',
    borderColor: '#E5E7EB',
    marginRight: 16,
  }
});

export default CarInfoCard;

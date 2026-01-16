import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import InputField from './InputField';
import { useHomeContext } from '../../context/HomeContext';

type LocationProps = {
  setShowPrediction: (value: boolean) => void;
  hasCenteredRef: React.MutableRefObject<boolean>;
};

const LocationSelect = ({ setShowPrediction, hasCenteredRef }: LocationProps) => {
  const {
    pickupAddress,
    setPickupAddress,
    dropoffAddress,
    setDropoffAddress,
    selectedInput,
    setSelectedInput,
  } = useHomeContext();

  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <View style={styles.iconWrapper}>
          <Image
            source={require('../../assets/images/ripple.png')}
            style={styles.icon}
          />
          <View style={styles.dottedLine} />
        </View>

        <View style={styles.inputWrapper}>
          <InputField
            selectedInput="pickup"
            value={pickupAddress}
            onChangeText={setPickupAddress}
            setShowPrediction={setShowPrediction}
            hasCenteredRef={hasCenteredRef}
            setSelectedInput={setSelectedInput}
            placeholder="Select Pickup"
            placeholderTextColor="#00ADEF"
          />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.iconWrapper}>
          <Image
            source={require('../../assets/images/location.png')}
            style={styles.locationIcon}
          />
        </View>

        <View style={styles.inputWrapper}>
          <InputField
            selectedInput="dropoff"
            value={dropoffAddress}
            onChangeText={setDropoffAddress}
            setShowPrediction={setShowPrediction}
            hasCenteredRef={hasCenteredRef}
            setSelectedInput={setSelectedInput}
            placeholder="Enter Destination"
            placeholderTextColor="#00ADEF"
          />
        </View>
      </View>
    </View>
  );
};

export default LocationSelect;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',

    position: 'relative',
  },
  iconWrapper: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    position: 'relative',
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  locationIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',

  },
  dottedLine: {
    position: 'absolute',
    top: 26,
    height: 40,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#ABABAB',
  },
  inputWrapper: {
    flex: 1,
  },
});

import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type CabInfoProps = {
  driverName?: string;
  vehicleType?: string;
  vehicleNumber?: string;
  driverRating?: number | string;
  driverImage?: any;
};

const CabInfo: React.FC<CabInfoProps> = ({
  driverName = 'Unknown Driver',
  vehicleType = 'Unknown Vehicle',
  vehicleNumber = '—',
  driverRating = '—',
  driverImage = require('../../../assets/images/driver.png'),
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Image source={driverImage} style={styles.driverImage} />
      </View>

      <View style={styles.middleSection}>
        <Text style={styles.driverName}>{driverName}</Text>
        <Text style={styles.carType}>{vehicleType}</Text>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.carNumber}>{vehicleNumber}</Text>
        <Text style={styles.rating}>{driverRating} ⭐</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  leftSection: {
    marginRight: 12,
  },
  driverImage: {
    width: 50,
    height: 50,
    borderRadius: 26,
    backgroundColor: '#F3F4F6',
  },
  middleSection: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  carType: {
    fontSize: 14,
    color: '#7C7C7C',
    marginTop: 2,
  },
  rightSection: {
    marginLeft: 8,
    alignItems: 'flex-end',
  },
  carNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    lineHeight: 22,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    paddingRight: 2,
    paddingLeft: 6,
    borderRadius: 4,
  },
});

export default CabInfo;

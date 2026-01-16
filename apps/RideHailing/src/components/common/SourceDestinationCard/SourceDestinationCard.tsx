import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';

interface SourceDestinationCardProps {
  pickup: string;
  drop: string;
}

const SourceDestinationCard: React.FC<SourceDestinationCardProps> = ({ pickup, drop }) => {
  return (
    <View style={styles.container}>
      {/* Pickup + Connector + Drop */}
      <View style={styles.iconColumn}>
        <Image
          source={require('../../../assets/images/ripple.png')}
          style={styles.icon}
        />
        <View style={styles.dottedLine} />
        <Image
          source={require('../../../assets/images/location.png')}
          style={styles.locationIcon}
        />
      </View>

      {/* Text Column */}
      <View style={styles.textColumn}>
        <View style={styles.textWrapper}>
          <Text
            style={styles.address}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {pickup}
          </Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.textWrapper}>
          <Text
            style={styles.address}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {drop}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SourceDestinationCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
  },
  iconColumn: {
    width: 32,
    alignItems: 'center',
  },
  textColumn: {
    flex: 1,
    justifyContent: 'space-between',
    paddingLeft: 12,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  locationIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  dottedLine: {
    flex: 1,
    width: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#ABABAB',
    marginVertical: 4,
  },
  textWrapper: {
    flexShrink: 1,
  },
  separator: {
    height: 16,
  },
  address: {
    fontSize: 14,
    color: '#000000',
    flexWrap: 'wrap',
    lineHeight: 20,
  },
});

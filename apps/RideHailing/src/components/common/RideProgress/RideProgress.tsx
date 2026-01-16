import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SourceDestinationCard from '../SourceDestinationCard/SourceDestinationCard';
import CabInfo from './CabInfo';
import PaymentInfo from './PaymentInfo';

const RideProgress = () => {

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>Drop location</Text>
        <Text style={styles.location}>Omaxe Plaza, Indirapuram</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.section}>
        <CabInfo />
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <SourceDestinationCard pickup='' drop='' />
      </View>

      <View style={styles.section}>

        <PaymentInfo />
      </View>
    </View>
  );
};

export default RideProgress;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#F8F8F8',
    gap: 14,
    paddingVertical: 4
  },

  section: {
    marginTop: 0,
  },

  label: {
    fontSize: 14,
    color: '#7C7C7C',
    lineHeight: 20,
    marginBottom: 2,
  },

  location: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDED',
    marginVertical: 2
  }
});

import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import DigiShortLogo from '../../assets/icons/DigiShortLogo';

const PoweredBy = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Powered by </Text>
      <Image
        style={styles.logo}
        source={require('../../assets/images/short-logo.png')}
      />
      <Text style={styles.text}> enabled by </Text>
      <Image
        style={styles.logo}
        source={require('../../assets/images/ondc_network_vertical.png')}
      />
    </View>
  );
};

export default PoweredBy;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
    color: '#000000',
    letterSpacing: 0.5,
  },
  logo: {
    width: 27,
    height: 24,
    marginHorizontal: 2,
  },
});
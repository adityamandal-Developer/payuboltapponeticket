import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Text,
} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
} from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';

import Header from '../../../components/common/Header/Header';

import { useFetchLoggedInUser } from '../../../services/apis/auth/hooks';
import {
  AuthScreens,
  AuthStackNavigationProp,
} from '../../../navigation/AuthStack';
import PoweredBy from '../../../components/common/PoweredBy/PoweredBy';
import NotificationSection from './Components/NotificationSection';

export default function TransportationSelectionScreen() {
  const { navigate } = useNavigation<AuthStackNavigationProp>();
  const { data: loggedInUser } = useFetchLoggedInUser();

  const transportationOptions = [
    {
      key: 'metro',
      label: 'Metro',
      image: (
        <Image
          style={{
            width: moderateScale(50),
            height: moderateVerticalScale(50),
            objectFit: 'contain',
          }}
          source={require('../../../assets/images/oneticketShortLogo.webp')}
        />
      ),
      onPress: () => {
        if (loggedInUser?.user?.firstSetup) {
          navigate(AuthScreens.Details);
        } else {
          navigate(AuthScreens.MetroStack as any);
        }
      },
    },
    {
      key: 'cabs',
      label: 'Taxi/Cabs',
      image: (
        <Image
          style={{
            width: moderateScale(50),
            height: moderateVerticalScale(50),
            objectFit: 'contain',
          }}
          source={require('../../../assets/images/taxi-logo.webp')}
        />
      ),
      onPress: () => {
        navigate(AuthScreens.RideHailingStack as any);
      },
    },
    {
      key: 'rikshaw',
      label: 'Auto Rickshaw',
      image: (
        <Image
          style={{
            width: moderateScale(50),
            height: moderateVerticalScale(50),
            objectFit: 'contain',
          }}
          source={require('../../../assets/images/auto-rickshaw-logo.webp')}
        />
      ),
      onPress: () => {
        navigate(AuthScreens.RideHailingStack as any);
      },
    },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Select Transportation"
        showBackButton={false}
        showHomeButton={false}
      />

      <View style={styles.contentContainer}>
        <View style={styles.grid}>
          {transportationOptions.map(option => (
            <View key={option.key} style={styles.cardWrapper}>
              <TouchableOpacity
                style={styles.card}
                onPress={option.onPress}
                activeOpacity={0.8}
              >
                <View style={styles.iconWrapper}>{option.image}</View>
                <Text style={styles.label}>{option.label}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
      <NotificationSection />
      <PoweredBy />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    paddingHorizontal: moderateScale(10),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '31%',
    marginTop: moderateVerticalScale(12),
  },
  card: {
    borderRadius: moderateScale(16),
    paddingVertical: moderateVerticalScale(12),
    paddingHorizontal: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F6FA',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  iconWrapper: {
    marginBottom: moderateVerticalScale(8),
  },
  label: {
    fontSize: moderateScale(12),
    fontWeight: '600',
    textAlign: 'center',
  },
});

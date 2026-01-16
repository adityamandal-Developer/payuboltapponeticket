import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import UserIcon from '../../assets/icons/UserIcon';
import SectionContainer from '../layout/SectionContainer';
import { GetRideProvidersApiResponse } from '../../services/ride/providers/types';
import { SvgUri } from 'react-native-svg';

interface RideOptionsSectionProps {
  title: string;
  vehicle: GetRideProvidersApiResponse['result']['vehicles'][number];
  selectedItem?: {
    name: string;
    bpp_id: string;
    providerId: string;
    itemId: string;
    price: string;
    vehicleCategory: string;
  } | null;
  onSelect?: (vehicle: GetRideProvidersApiResponse['result']['vehicles'][number], item: GetRideProvidersApiResponse['result']['vehicles'][number]['items'][number]) => void;
}

const RideOptionsSection: React.FC<RideOptionsSectionProps> = ({
  title,
  vehicle,
  selectedItem,
  onSelect,
}) => {
  return (
    <SectionContainer title={title}>
      <FlatList
        data={vehicle.items}
        keyExtractor={item => `${item.itemId}:${item.bpp_id}`}
        renderItem={({ item }) => {
          const isSelected = (item.itemId === selectedItem?.itemId && item.bpp_id === selectedItem?.bpp_id);
          const Container = isSelected ? LinearGradient : View;
          return (
            <Container
              colors={
                isSelected ? ['#D8F2FD', '#FFFFFF'] : ['#FFFFFF', '#FFFFFF']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ borderRadius: 10 }}
            >
              <TouchableOpacity
                style={[styles.optionCard, isSelected && styles.selectedCard]}
                activeOpacity={0.8}
                onPress={() => onSelect?.(vehicle, item)}>
                <View style={styles.leftSection}>
                  <View style={[styles.image, { width: 50, height: 50 }]}>
                  <SvgUri
                  uri={item.image}
                  width={50}
                  height={50}
                  />
                  </View>
                  {/* <Image source={{uri: item.image}} style={[styles.image, { width: 50, height: 50 }]} resizeMode="contain" /> */}
                  <View>
                    <Text style={styles.optionName}>{item.variant}</Text>
                    <View style={styles.subRow}>
                      <Text style={styles.subText}>{item.name}</Text>
                      <Text style={styles.subText}> • </Text>
                      <UserIcon size={12} />
                      <Text style={styles.subText}> {item.capacity}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.rightSection}>
                  <Text style={styles.price}>₹{item.price.value}</Text>
                  <Text style={styles.eta}>in {item.eta}</Text>
                </View>
              </TouchableOpacity>
            </Container>
          );
        }}
      />
    </SectionContainer>
  );
};

export default RideOptionsSection;

const styles = StyleSheet.create({
  optionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: '#00ADEF',
    backgroundColor: 'transparent',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    // width: 40,
    // height: 40,
    marginRight: 10,
    // resizeMode: 'contain',
  },
  optionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
    maxWidth: 100
  },
  subText: {
    fontSize: 12,
    color: '#7c7c7c',
    marginTop: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  eta: {
    fontSize: 12,
    color: '#7c7c7c',
  },
});

import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ChevronRightIcon from '../../assets/icons/ChevronRightIcon';
import HelpIcon from '../../assets/icons/HelpIcon';
import SourceDestinationCard from '../../components/common/SourceDestinationCard/SourceDestinationCard';
import { useGetOrderDetails } from '../../services/ride/activeOrder/hooks';
import EventManager from '../../utils/EventManager';
import { getDuration } from './function';
import { OnPressHelpAndSupportData } from './TripDetailsWithProvider';
import { formatDateWithTime } from '../../utils/formatDate';
import { useInvoiceDownload } from '../../hooks/useInvoiceDownload';
import { getDrivingDistance } from '../../services/google/getDrivingDistance';
import { formatDistance } from '../../utils/formatDistance';
import { SvgUri } from 'react-native-svg';

export type TripDetails = {
  _id: string;
  provider_id: string;
  bpp_id: string;
  transaction_id: string;
  OrderId: string;
  OrderStatus: string;
  RideState: string;
  driverDetail: {
    contact: { phone: string };
    person: { name: string };
  };
  vehicleDetail: {
    category: string;
    variant: string;
    make: string;
    model: string;
    registration: string;
  };
  tripDetail: {
    startlocation: { gps: string; name: string };
    endlocation: { gps: string; name: string };
  };
  Otp: { token: string; valid_to: string };
  created_at: string;
  updated_at: string;
  faireDetail?: { estimatedFare?: string };
};

type TripDetailsScreenProps = {
  orderId: string;
  onPressHelpAndSupport: (data: OnPressHelpAndSupportData) => void;
};

const TripDetailsScreen = (props: TripDetailsScreenProps) => {
  const [distance, setDistance] = useState<string | null>(null);
  const { mutate, data, loading } = useGetOrderDetails();
  const { downloadAndOpen, downloading, progress } = useInvoiceDownload({
    filenamePrefix: `Invoice-${props.orderId}}`,
    isSignedUrl: false,
  });
  useEffect(() => {
    mutate({ id: props.orderId });
  }, []);

  useEffect(() => {
    if (data?.result?.tripDetail?.startlocation?.gps && data?.result?.tripDetail?.endlocation?.gps) {

      getDrivingDistance(data?.result?.tripDetail?.startlocation?.gps, data?.result?.tripDetail?.endlocation?.gps)
        .then((data) => {
          setDistance(formatDistance(data.meters));
        })
    }
  }, [data?.result?.tripDetail?.startlocation?.gps, data?.result?.tripDetail?.endlocation?.gps])

  const status = data?.result?.OrderStatus?.toLowerCase();
  const isActive = status === "active";
  const isCancelled = status === "cancelled";
  const isCompleted = status === "completed";


  const handleHelpAndSupportClick = () => {
    const ride: any = data?.result;

    EventManager.trackEvent('Help_and_Support_clicked', {
      timestamp: new Date().toISOString(),
      order_id: ride?.OrderId || 'NA',
      driver_contact: ride?.driverDetail?.contact?.phone || 'NA',
      SNP: ride?.provider_id || 'NA',
      pickup_address: ride?.tripDetail?.startlocation?.name || 'NA',
      pickup_lat_long: ride?.tripDetail?.startlocation?.gps || 'NA',
      drop_address: ride?.tripDetail?.endlocation?.name || 'NA',
      drop_lat_long: ride?.tripDetail?.endlocation?.gps || 'NA',
    });

    props.onPressHelpAndSupport({
      order_id: ride?.OrderId || 'NA',
      transaction_id: ride?.transaction_id || 'NA',
    });
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }


  return (<>
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <View style={styles.driverRow}>
          <View style={styles.driverLeft}>
            {!!data?.result?.driverDetail?.image && <View style={styles.driverImage}>
              <SvgUri
                uri={data.result.driverDetail.image}
                width={50}
                height={50}
              />
            </View>}
            <View style={{ gap: 2 }}>
              <Text style={styles.driverName}>
                {data?.result?.driverDetail?.person?.name}
              </Text>
            </View>
          </View>

          <View style={styles.driverRight}>
            <Text style={styles.vehicleNumber}>
              {data?.result?.vehicleDetail?.registration}
            </Text>
            <Text
              style={[
                styles.completedText,
                isActive
                  ? { color: "#FACC15" }
                  : isCancelled
                    ? { color: "#B4413A" }
                    : { color: "#22C55E" },
              ]}>
              {isActive
                ? 'Active'
                : isCompleted
                  ?
                  'Completed' :
                  isCancelled
                    ?
                    "Cancelled"
                    : "NA"}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />
        <SourceDestinationCard
          pickup={data?.result?.tripDetail?.startlocation?.name || 'NA'}
          drop={data?.result?.tripDetail?.endlocation?.name || 'NA'}
        />
        <View style={styles.divider} />
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Service Type</Text>
            <Text style={styles.value}>
              {data?.result?.vehicleDetail?.category || 'N/A'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Ride Booked</Text>
            <Text style={styles.value}>
              {data?.result?.created_at
                ? formatDateWithTime(data.result.created_at)
                : 'NA'}
            </Text>
          </View>

          {!isCancelled && <View style={styles.infoRow}>
            <Text style={styles.label}>Ride ended</Text>
            <Text style={styles.value}>
              {data?.result?.updated_at
                ? formatDateWithTime(data.result.updated_at)
                : 'NA'}
            </Text>
          </View>}

          <View style={styles.infoRow}>
            <Text style={styles.label}>Ride ID</Text>
            <Text style={styles.value}>{data?.result?.OrderId}</Text>
          </View>

          {!isCancelled && <View style={styles.infoRow}>
            <Text style={styles.label}>Duration</Text>
            <Text style={styles.value}>
              {!!data?.result?.created_at &&
                !!data?.result?.updated_at &&
                getDuration(data.result.created_at, data.result.updated_at)}
            </Text>
          </View>}

          {!!distance && <View style={styles.infoRow}>
            <Text style={styles.label}>Distance</Text>
            <Text style={styles.value}>{distance}</Text>
          </View>}

          {!isCancelled && <View style={styles.infoRow}>
            <Text style={styles.label}>Amount Paid</Text>
            <Text style={[styles.value, styles.amount]}>
              ₹{data?.result?.finalAmountToPay || data?.result?.faireDetail?.estimatedFare || 0}
            </Text>
          </View>}

          {isCompleted && <TouchableOpacity onPress={async () => { await downloadAndOpen(props.orderId) }}>
            <Text style={styles.downloadText}>{downloading ? `Downloading... ${progress * 100}%` : "Download Invoice"}</Text>
          </TouchableOpacity>}
        </View>
      </View>
      <TouchableOpacity style={styles.helpCard} onPress={handleHelpAndSupportClick}>
        <View style={styles.helpLeft}>
          <HelpIcon size={22} color="black" />
          <Text style={styles.helpText}>Help & Support</Text>
        </View>
        <ChevronRightIcon size={20} color="#8E8E93" />
      </TouchableOpacity>
    </ScrollView>
  </>
  );
};

export default TripDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    backgroundColor: '#fff',
  },
  headerTitle: { fontSize: 16, fontWeight: '600', marginLeft: 10, color: '#000' },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  driverRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  driverLeft: { flexDirection: 'row', alignItems: 'center' },
  driverImage: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  driverName: { fontSize: 16, fontWeight: '600', color: '#000' },
  ratingText: { fontSize: 13 },
  driverRight: { alignItems: 'flex-end', gap: 2 },
  vehicleNumber: { fontSize: 16, fontWeight: '700', color: '#000' },
  completedText: { fontSize: 13, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E5E5EA', marginVertical: 16 },
  infoSection: { gap: 16 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: '#7C7C7C', fontSize: 14, fontWeight: '500' },
  value: { color: '#000000ff', fontSize: 14, fontWeight: '400' },
  amount: { fontSize: 15, fontWeight: '700' },
  downloadText: {
    color: '#00ADEF',
    marginTop: 8,
    fontWeight: '500',
    fontSize: 14,
    textAlign: 'right',
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  helpLeft: { flexDirection: 'row', alignItems: 'center' },
  helpText: { fontSize: 15, fontWeight: '500', marginLeft: 10, color: '#000' },
});

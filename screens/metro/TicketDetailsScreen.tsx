import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  RefreshControl,
  Linking,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../../components/common/Header/Header';
import FullScreenLoader from '../../components/common/Loaders/FullScreenLoader';
import { useFetchgetMetroTicketStatus } from '../../services/apis/metro/status/hooks';
import {
  MetroScreens,
  MetroStackNavigationProp,
} from '../../navigation/metro/MetroStack';
import HelpIcon from '../../assets/icons/HelpIcon';
import { MetroWithTabsStackNavigationProp } from '../../navigation/metro/MetroWithTabsStack';
import QRCodeSection from '../../components/ticketDetail/QRCodeSection';
import BillingDetailsSection from '../../components/ticketDetail/BillingDetailsSection';
import TicketDetailSection from '../../components/ticketDetail/TicketDetailSection';
import CancellationModal from '../../components/common/Modals/CancellationModal';
import RouteSection from '../../components/ticketDetail/RouteSection';
import { useTheme } from '../../theme/ThemeProvider';
import { Button } from '../../components/common/Button/Button';
import { CustomText } from '../../components/common/Text/CustomText';
import { ms, mvs } from 'react-native-size-matters';
import InfoSection from '../../components/ticketDetail/InfoSection';
import { loadData, saveData } from '../../utils/StorageHelper';
import {
  OfflineScreens,
  OfflineStackRouteProp,
} from '../../navigation/OfflineStack';
import { GetMetroTicketStatusApiResponse } from '../../services/apis/metro/status/types';
import { useInvoiceDownload } from '../../hooks/useInvoiceDownload';
import { useSetBrightness } from '../../hooks/useSetBrightness';
import { useCaptureProtection } from '../../hooks/useCaptureProtection';

const TicketDetailsScreen = () => {
  useSetBrightness();
  const { navigate } = useNavigation<
    MetroWithTabsStackNavigationProp & MetroStackNavigationProp
  >();

  const { theme } = useTheme();
  const { params } =
    useRoute<OfflineStackRouteProp<OfflineScreens.TicketDetails>>();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);
  const [offlineData, setOfflineData] = useState<
    GetMetroTicketStatusApiResponse['result']
  >({
    _id: 'NA',
    status: 'NA',
    startStation: 'NA',
    destinationStation: 'NA',
    ticketCount: 0,
    totalPrice: 0,
    itemName: 'NA',
    routes: [],
    multipleProviders: false,
    isCancellationAvilable: false,
    cancellationCharges: 0,
    refundAmount: 0,
    createdAt: 'NA',
    billingDetails: {
      name: 'NA',
      email: 'NA',
      phone: 'NA',
      status: 'NA',
    },
    line: 'NA',
    tickets: [],
  });
  const [showCancellationDetails, setShowCancellationDetails] =
    useState<Boolean>(false);

  const todayDate = new Date().toISOString().split('T')[0];

  const {
    data: getTicketStatus,
    isLoading: getTicketStatusLoading,
    refetch,
  } = useFetchgetMetroTicketStatus({ transaction_id: params.transaction_id });
  useCaptureProtection(
    getTicketStatus?.result?.tickets?.[0]?.[0]?.line === 'bmrcl' ||
      (!!params?.isOffline && offlineData?.tickets?.[0]?.[0]?.line === 'bmrcl'),
  );

  const handleRaiseIssue = () =>
    navigate(MetroScreens.RaiseIssue, {
      transaction_id: getTicketStatus?.result?._id || '',
      orders:
        getTicketStatus?.result?.tickets?.[0]?.map(item => ({
          startStation: item.startStation,
          destinationStation: item.destinationStation,
          transaction_id: item.transaction_id,
        })) || [],
    });

  const shouldShowCancelButton = useMemo(() => {
    if (!getTicketStatus?.result) return false;

    const createdDate = getTicketStatus?.result?.createdAt?.split('T')[0];
    const isToday = createdDate === todayDate;

    const firstTicketStatus =
      getTicketStatus?.result?.tickets?.[0]?.[0]?.status;

    return (
      getTicketStatus?.result?.isCancellationAvilable === true &&
      getTicketStatus?.result?.status === 'SUCCESSFUL' &&
      isToday &&
      firstTicketStatus === 'UNCLAIMED'
    );
  }, [getTicketStatus?.result, todayDate]);

  const handleRefresh = async () => {
    try {
      setIsRefreshing(true);
      await refetch();
    } catch (error) {
      console.error('Error refreshing ticket:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (getTicketStatus?.result && !params?.isOffline) {
      saveData('TICKET_DETAILS', getTicketStatus.result);
    }
  }, [getTicketStatus?.result]);

  const getofflineData = async () => {
    const data = await loadData('TICKET_WITH_ID', params.transaction_id);
    setOfflineData(data);
  };

  useEffect(() => {
    if (params?.isOffline) {
      getofflineData();
    }
  }, [params?.isOffline]);

  const { downloadAndOpen, downloading, progress } = useInvoiceDownload({
    filenamePrefix: `Invoice-${params.transaction_id}}`,
    isSignedUrl: false,
  });

  if (!params?.isOffline && getTicketStatusLoading) {
    return <FullScreenLoader />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Header
        showBackButton
        title="QR Ticket"
        showHomeButton={false}
        rightComponent={
          !params?.isOffline ? (
            <View>
              <Button size="sm" variant="text" onPress={handleRaiseIssue}>
                <HelpIcon size={20} color={theme.colors.text} />
              </Button>
            </View>
          ) : null
        }
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={!params?.isOffline && isRefreshing}
            onRefresh={() => !params?.isOffline && handleRefresh()}
            colors={[theme.colors.primary[500]]} // Android spinner color
            tintColor={theme.colors.primary[500]} // iOS spinner color
          />
        }
      >
        <View
          style={[
            styles.contentContainer,
            { backgroundColor: theme.colors.backdrop },
          ]}
        >
          {/* qr tickets */}
          <QRCodeSection
            tickets={
              params?.isOffline
                ? offlineData?.tickets ?? [[]]
                : getTicketStatus?.result?.tickets ?? [[]]
            }
            isMultipleProviders={
              params?.isOffline
                ? offlineData?.multipleProviders ?? false
                : getTicketStatus?.result?.multipleProviders ?? false
            }
            issuedOn={
              params?.isOffline
                ? offlineData?.createdAt ?? ''
                : getTicketStatus?.result?.createdAt ?? ''
            }
            status={
              params?.isOffline
                ? offlineData?.status ?? ''
                : getTicketStatus?.result?.status ?? ''
            }
            startStation={
              params?.isOffline
                ? offlineData?.startStation ?? ''
                : getTicketStatus?.result?.startStation ?? ''
            }
            destinationStation={
              params?.isOffline
                ? offlineData?.destinationStation ?? ''
                : getTicketStatus?.result?.destinationStation ?? ''
            }
          />

          <InfoSection />

          {/* Route Section */}
          {(
            params?.isOffline
              ? offlineData?.routes?.length
              : getTicketStatus?.result?.routes?.length
          ) ? (
            <RouteSection
              routes={
                params?.isOffline
                  ? offlineData?.routes ?? []
                  : getTicketStatus?.result?.routes ?? []
              }
            />
          ) : null}

          {/* Billing Details Section */}
          {(() => {
            const status = params?.isOffline
              ? offlineData?.status
              : getTicketStatus?.result?.status;

            return (
              (status === 'SUCCESSFUL' ||
                status === 'CANCELLED' ||
                status === 'CANCEL_INITIATED') && (
                <BillingDetailsSection
                  billingDetails={
                    params?.isOffline
                      ? offlineData?.billingDetails ?? {
                          name: 'NA',
                          email: 'NA',
                          phone: 'NA',
                          status: 'NA',
                        }
                      : getTicketStatus?.result?.billingDetails ?? {
                          name: 'NA',
                          email: 'NA',
                          phone: 'NA',
                          status: 'NA',
                        }
                  }
                  status={status ?? 'NA'}
                  totalPrice={
                    params?.isOffline
                      ? offlineData?.totalPrice ?? 0
                      : getTicketStatus?.result?.totalPrice ?? 0
                  }
                  cancellationCharges={
                    params?.isOffline
                      ? offlineData?.cancellationCharges ?? 0
                      : getTicketStatus?.result?.cancellationCharges ?? 0
                  }
                  refundAmount={
                    params?.isOffline
                      ? offlineData?.refundAmount ?? 0
                      : getTicketStatus?.result?.refundAmount ?? 0
                  }
                />
              )
            );
          })()}

          {/* Ticket Details Section */}
          <TicketDetailSection
            status={
              params?.isOffline
                ? offlineData?.status ?? 'NA'
                : getTicketStatus?.result?.status ?? 'NA'
            }
            itemName={
              params?.isOffline
                ? offlineData?.itemName ?? 'NA'
                : getTicketStatus?.result?.itemName ?? 'NA'
            }
            ticketCount={
              params?.isOffline
                ? offlineData?.ticketCount ?? 0
                : getTicketStatus?.result?.ticketCount ?? 0
            }
            totalPrice={
              params?.isOffline
                ? offlineData?.totalPrice ?? 0
                : getTicketStatus?.result?.totalPrice ?? 0
            }
          />

          {/* help links */}
          {!params?.isOffline && (
            <View
              style={[
                styles.helpContainer,
                {
                  backgroundColor: theme.colors.background,
                  shadowColor: theme.colors.shadow,
                },
              ]}
            >
              <View style={styles.helpTextContainer}>
                <CustomText variant="body1">Having any issue?</CustomText>
                <Pressable onPress={handleRaiseIssue}>
                  <CustomText
                    variant="body1"
                    style={{ color: theme.colors.primary[500], marginLeft: 4 }}
                  >
                    Raise Issue
                  </CustomText>
                </Pressable>
              </View>
              <View style={styles.helpTextContainer}>
                <Pressable
                  onPress={() => {
                    Linking.openURL(
                      'https://www.sequelstring.com/termsofservice',
                    );
                  }}
                >
                  <CustomText
                    variant="body1"
                    style={{
                      color: theme.colors.primary[500],
                      textDecorationLine: 'underline',
                    }}
                  >
                    Terms and conditions
                  </CustomText>
                </Pressable>
              </View>

              {/* cancel button */}
              {shouldShowCancelButton && !showCancellationDetails && (
                <Button
                  variant="outlined"
                  style={styles.cancelButton}
                  textStyle={{ color: theme.colors.error[500] }}
                  pressedStyle={{ backgroundColor: theme.colors.error[100] }}
                  onPress={() => setIsCancelModalVisible(true)}
                >
                  Cancel Ticket
                </Button>
              )}
            </View>
          )}
          {getTicketStatus?.result?.status === 'SUCCESSFUL' &&
            !!getTicketStatus?.result?._id && (
              <Button
                variant="primary"
                disabled={downloading}
                onPress={async () => {
                  await downloadAndOpen(getTicketStatus.result._id);
                }}
              >
                {downloading
                  ? `Downloading... ${progress * 100}%`
                  : 'Download Invoice'}
              </Button>
            )}
        </View>
      </ScrollView>
      <CancellationModal
        isCancelModalVisible={isCancelModalVisible}
        setIsCancelModalVisible={setIsCancelModalVisible}
        setShowCancellationDetails={setShowCancellationDetails}
        transaction_id={params.transaction_id}
        onCancelSuccess={() => {
          setShowCancellationDetails(true);
          refetch();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    flex: 1,
    padding: ms(20),
    gap: mvs(16),
  },
  helpContainer: {
    width: '100%',
    padding: ms(12),
    borderRadius: ms(8),
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: ms(4),
    elevation: 2,
    // gap: ms(8),
  },
  helpTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancelButton: {
    marginTop: mvs(12),
    borderColor: 'red',
  },
  absoluteFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});

export default TicketDetailsScreen;

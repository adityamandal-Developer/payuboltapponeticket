import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import Header from '../../../components/common/Header/Header';
import {
  useMutateCreatePayment,
  useMutateErrorPayment,
  useMutateVerifyPayment,
} from '../../../services/apis/metro/payment/hooks';
import RazorpayCheckout, { CheckoutOptions } from 'react-native-razorpay';
import FullScreenLoader from '../../../components/common/Loaders/FullScreenLoader';
import {
  MetroScreens,
  MetroStackNavigationProp,
  MetroStackRouteProp,
} from '../../../navigation/metro/MetroStack';
import { MetroWithTabsScreens } from '../../../navigation/metro/MetroWithTabsStack';
import { MetroTabScreens } from '../../../navigation/metro/MetroTabs';
import { useMutateInitMetroTicketV2 } from '../../../services/apis/metro/ticketInit/hooks';
import { InitMetroTicketV2ApiPayload } from '../../../services/apis/metro/ticketInit/types';
import { useMutateConfirmMetroTicket } from '../../../services/apis/metro/confirmTicket/hooks';
import { Button } from '../../../components/common/Button/Button';
import { Input } from '../../../components/common/Input/Input';
import { CustomText } from '../../../components/common/Text/CustomText';
import MinusIcon from '../../../assets/icons/MinusIcon';
import PlusIcon from '../../../assets/icons/PlusIcon';
import RightArrowIcon from '../../../assets/icons/RightArrowIcon';
import Toast from 'react-native-toast-message';
import { useCommonPayU } from '../../../hooks/useCommonPayU';
import axios from 'axios';

const isProd: boolean = true;
const PAYMENT_URL = isProd
  ? 'https://ondc-preprod.sequelstring.com/payment-service-payu/api/v1'
  : ' https://calligraphical-unlanguidly-joanna.ngrok-free.dev/api/v1';

console.log('used backend url --->', PAYMENT_URL);
const BuyTicketScreen = () => {
  const { theme } = useTheme();
  const {
    initiateBolt,
    initiatePG,
    loading: payULoading,
  } = useCommonPayU(PAYMENT_URL);
  const { navigate, replace } = useNavigation<MetroStackNavigationProp>();
  const {
    params: { startStation, destinationStation, item, cityCode },
  } = useRoute<MetroStackRouteProp<MetroScreens.BuyTicket>>();
  const [selectedGateway, setSelectedGateway] = useState<'BOLT' | 'PG'>();
  const singleTicketPrice = item.providers.reduce(
    (last, curr) => last + curr.price,
    0,
  );
  const [ticketCount, setTicketCount] = useState<number>(1);
  const [isNavigating, setIsNavigating] = useState(false);

  const { mutateAsync: errorPayment, isPending: errorPaymentLoading } =
    useMutateErrorPayment(_data => {
      navigate(MetroScreens.MetroTabs, {
        screen: MetroTabScreens.MetroWithTabsStack,
        params: {
          screen: MetroWithTabsScreens.SelectStations,
          params: { from: '', to: '' },
        },
      });
    });

  const {
    mutateAsync: confirmMetroTicket,
    isPending: confirmMetroTicketLoading,
  } = useMutateConfirmMetroTicket(data => {
    if (data.status === 'success') {
      replace(MetroScreens.MetroTabs, {
        screen: MetroTabScreens.MetroWithTabsStack,
        params: {
          screen: MetroWithTabsScreens.TicketDetails,
          params: { transaction_id: data.transaction_id },
        },
      });
    } else {
      navigate(MetroScreens.MetroTabs, {
        screen: MetroTabScreens.MetroWithTabsStack,
        params: {
          screen: MetroWithTabsScreens.SelectStations,
          params: { from: '', to: '' },
        },
      });
    }
  });

  const { mutateAsync: verifyPayment, isPending: verifyPaymentLoading } =
    useMutateVerifyPayment(data => {
      if (data.status === 'success') {
        confirmMetroTicket({ transaction_id: data.payment.transaction_id });
      } else {
        navigate(MetroScreens.MetroTabs, {
          screen: MetroTabScreens.MetroWithTabsStack,
          params: {
            screen: MetroWithTabsScreens.SelectStations,
            params: { from: '', to: '' },
          },
        });
      }
    });

  // const { mutateAsync: createPayment, isPending: createPaymentLoading } =
  //   useMutateCreatePayment(async data => {
  //     if (data.status === 'success') {
  //       if (data.type === 'BOLT') {
  //         console.log('Initiating BOLT Payment with data:', data);
  //         PayUUPIBoltUiSdk.initSDK(data.payment.initConfig);
  //         PayUUPIBoltUiSdk.payURegisterAndPay(data.payment.paymentConfig);
  //       } else {
  //         var options: CheckoutOptions = {
  //           ...data.payment,
  //           theme: { color: `${theme.colors.primary[500]}` },
  //         };
  //         RazorpayCheckout.open(options)
  //           .then(data => {
  //             verifyPayment({
  //               razorpay_order_id: data.razorpay_order_id,
  //               razorpay_payment_id: data.razorpay_payment_id,
  //               razorpay_signature: data.razorpay_signature,
  //             });
  //           })
  //           .catch(error => {
  //             errorPayment({ order_id: data.payment.order_id, error });
  //           });
  //       }
  //     }
  //   });

  const { mutateAsync: createPayment, isPending: createPaymentLoading } =
    useMutateCreatePayment(async data => {
      console.log('data.type', data.type);
      if (data.status === 'success') {
        if (data.type === 'BOLT') {
          console.log('Initiating BOLT');
          console.log('DATA --->', data);
          initiateBolt(
            {
              ...data.payment,
            },
            {
              onSuccess: async _res => {
                // //TODO REMOVE IN Prod
                console.log(' data.payment', data.payment);
                await axios.post(
                  'https://demo-products.sequelstring.com/payupg-testing/payment/webhook',
                  data.payment,
                );
                confirmMetroTicket({
                  transaction_id: data.payment.transaction_id,
                });
              },
              onFailure: async res => {
                errorPayment({
                  order_id: data.payment.transaction_id,
                  error: res,
                });
              },
              onCancel: async res => {
                console.log('Cancel --> ', res);
                errorPayment({
                  order_id: data.payment.transaction_id,
                  error: 'The transaction was cancelled',
                });
              },
            },
          );
        } else {
          var options: CheckoutOptions = {
            ...data.payment,
            theme: { color: `${theme.colors.primary[500]}` },
          };
          RazorpayCheckout.open(options)
            .then(data => {
              verifyPayment({
                razorpay_order_id: data.razorpay_order_id,
                razorpay_payment_id: data.razorpay_payment_id,
                razorpay_signature: data.razorpay_signature,
              });
            })
            .catch(error => {
              errorPayment({ order_id: data.payment.order_id, error });
            });
        }
      }
    });

  const handlePaymentPg = async () => {
    initiatePG(
      {
        amount: '1',
        firstName: 'Aditya',
        email: 'mandaladitya901@gmail.com',
        phone: '7477470058',
        productInfo: 'Test Product',
        appReferenceId: `REF_${Date.now()}`,
        gateway: 'PG',
        refId: 'oneticket',
        webhook: 'https://cbjs.payu.in/sdk/failure',
      },
      {
        onSuccess: res => {
          console.log('PG Success', res);
          Toast.show({
            text1: 'Payment Success',
            type: 'success',
          });
        },
        onFailure: res => {
          console.log('PG Success', res);
          Toast.show({
            text1: 'Payment Failed',
            type: 'error',
          });
        },
        onCancel: res => {
          console.log('Cancle PG', res);
          Toast.show({
            text1: 'Payment cancel',
            type: 'info',
          });
        },
      },
    );
  };

  const {
    mutateAsync: initMetroTicketV2,
    isPending: initMetroTicketV2Loading,
  } = useMutateInitMetroTicketV2(data => {
    if (data.status === 'success') {
      createPayment({
        transaction_id: data.transaction_id,
        amount: singleTicketPrice * ticketCount,
        gateway: selectedGateway,
      });
    } else {
      navigate(MetroScreens.MetroTabs, {
        screen: MetroTabScreens.MetroWithTabsStack,
        params: {
          screen: MetroWithTabsScreens.SelectStations,
          params: { from: '', to: '' },
        },
      });
    }
  });

  const increaseTicketCount = () => {
    if (ticketCount < item.maximumTicketAvi) {
      setTicketCount(ticketCount + 1);
    } else {
      Toast.show({
        text1: `Maximum ${item.maximumTicketAvi} passengers tickets are allowed per transaction`,
        type: 'info',
      });
    }
  };

  const decreaseTicketCount = () => {
    if (ticketCount > 1) setTicketCount(ticketCount - 1);
  };

  const handleProceedClick = (gateway?: 'BOLT' | 'PG') => {
    setSelectedGateway(gateway);
    const payloadData: InitMetroTicketV2ApiPayload = {
      itemName: item.itemName,
      cityCode,
      ticketCount,
      startStation,
      destinationStation,
      providers: item.providers,
    };
    setIsNavigating(true);
    initMetroTicketV2(payloadData);
  };

  if (
    verifyPaymentLoading ||
    errorPaymentLoading ||
    confirmMetroTicketLoading ||
    isNavigating
  ) {
    return <FullScreenLoader />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Header showBackButton title="Buy Ticket" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentContainer}>
          {/* From Field */}
          <View>
            <CustomText variant="labelMedium" style={styles.label}>
              From
            </CustomText>
            <Input
              value={startStation}
              readOnly
              variant="filled"
              containerStyle={{ borderColor: theme.colors.border }}
            />
          </View>

          {/* To Field */}
          <View>
            <CustomText variant="labelMedium" style={styles.label}>
              To
            </CustomText>
            <Input
              value={destinationStation}
              readOnly
              variant="filled"
              containerStyle={{ borderColor: theme.colors.border }}
            />
            <View
              style={[styles.divider, { backgroundColor: theme.colors.border }]}
            />
          </View>

          {/* Ticket Type & Fare */}
          <View style={styles.rowSpaceBetween}>
            <View>
              <CustomText variant="labelMedium" style={styles.label}>
                Ticket Type
              </CustomText>
              <CustomText
                variant="body1"
                style={{ color: theme.colors.primary[500] }}
              >
                {item.itemName}
              </CustomText>
            </View>
            <View>
              {/* <CustomText variant="labelMedium" style={{...styles.label, textAlign: "right"}}>
                                Passenger
                            </CustomText> */}
              <View style={styles.counterContainer}>
                <TouchableOpacity
                  onPress={decreaseTicketCount}
                  disabled={ticketCount === 1}
                  style={[
                    styles.counterButton,
                    {
                      borderColor: theme.colors.primary[500],
                      opacity: ticketCount === 1 ? 0.5 : 1,
                    },
                  ]}
                >
                  <MinusIcon size={ms(18)} color={theme.colors.primary[500]} />
                </TouchableOpacity>
                <CustomText variant="body1" style={styles.counterText}>
                  {ticketCount}
                </CustomText>
                <TouchableOpacity
                  onPress={increaseTicketCount}
                  // disabled={ticketCount === item.maximumTicketAvi}
                  style={[
                    styles.counterButton,
                    {
                      borderColor: theme.colors.primary[500],
                      opacity: ticketCount === item.maximumTicketAvi ? 0.5 : 1,
                    },
                  ]}
                >
                  <PlusIcon size={ms(18)} color={theme.colors.primary[500]} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {item.providers.length > 1 ? (
            <>
              <View>
                <CustomText variant="labelMedium" style={styles.label}>
                  Fare Breakdown
                </CustomText>
                <View>
                  {item.providers.map((provider, index) => (
                    <View key={index} style={styles.fareRow}>
                      <View style={styles.stationRoute}>
                        <CustomText variant="body2">
                          {provider.startStationName}
                        </CustomText>
                        <RightArrowIcon size={ms(14)} />
                        <CustomText variant="body2">
                          {provider.destinationStationName}
                        </CustomText>
                      </View>
                      <CustomText variant="body2">
                        ₹{provider.price.toFixed(2)}
                      </CustomText>
                    </View>
                  ))}
                  <View
                    style={[
                      styles.divider,
                      { backgroundColor: theme.colors.border },
                    ]}
                  />
                  <View style={styles.totalRow}>
                    <CustomText variant="body2" style={styles.totalLabel}>
                      Total per integrated ticket
                    </CustomText>
                    <CustomText variant="body2" style={styles.totalPrice}>
                      ₹{singleTicketPrice.toFixed(2)}
                    </CustomText>
                  </View>
                </View>
              </View>
              {/* Total Amount */}
              <View
                style={[
                  styles.rowSpaceBetween,
                  styles.totalAmountContainer,
                  { alignItems: 'baseline' },
                ]}
              >
                <CustomText variant="labelMedium" style={styles.label}>
                  Total Amount
                </CustomText>
                <CustomText
                  variant="heading3"
                  style={{ color: theme.colors.primary[600] }}
                >
                  ₹{(ticketCount * singleTicketPrice).toFixed(2)}
                </CustomText>
              </View>
            </>
          ) : (
            <View style={[styles.rowSpaceBetween, { marginTop: mvs(16) }]}>
              <View>
                <CustomText variant="labelMedium" style={styles.label}>
                  Fare
                </CustomText>
                <CustomText variant="body2">
                  ₹{singleTicketPrice} per ticket
                </CustomText>
              </View>
              <View>
                <CustomText variant="labelMedium" style={styles.label}>
                  Total Amount
                </CustomText>
                <CustomText
                  variant="heading3"
                  style={{ color: theme.colors.primary[600] }}
                >
                  ₹{(ticketCount * singleTicketPrice).toFixed(2)}
                </CustomText>
              </View>
            </View>
          )}
        </View>
        {/* Proceed Button at the Bottom */}
        <Button
          loading={initMetroTicketV2Loading || createPaymentLoading}
          disabled={initMetroTicketV2Loading || createPaymentLoading}
          variant="primary"
          style={styles.proceedButton}
          onPress={() => handleProceedClick('BOLT')}
        >
          Proceed to Pay BOLT
        </Button>
        <Button
          loading={initMetroTicketV2Loading || createPaymentLoading}
          disabled={initMetroTicketV2Loading || createPaymentLoading}
          variant="primary"
          style={styles.proceedButton}
          onPress={handlePaymentPg}
        // onPress={() => handleProceedClick('PG')}
        >
          Proceed to Pay PG
        </Button>
        <Button
          loading={initMetroTicketV2Loading || createPaymentLoading}
          disabled={initMetroTicketV2Loading || createPaymentLoading}
          variant="primary"
          style={styles.proceedButton}
          onPress={handleProceedClick}
        >
          Proceed to Pay
        </Button>
      </ScrollView>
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
    paddingHorizontal: ms(24),
    paddingVertical: mvs(16),
  },
  label: {
    marginBottom: mvs(8),
  },
  disabledInput: {
    borderWidth: 1,
  },
  divider: {
    height: 1,
    marginVertical: mvs(16),
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: mvs(8),
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  counterButton: {
    borderWidth: 1,
    borderRadius: ms(100),
    padding: ms(4),
  },
  counterText: {
    marginHorizontal: ms(16),
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: mvs(4),
  },
  stationRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    flexWrap: 'wrap',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontWeight: '500',
  },
  totalPrice: {
    fontWeight: '500',
  },
  totalAmountContainer: {
    alignItems: 'center',
  },
  proceedButton: {
    marginHorizontal: ms(24),
    marginVertical: mvs(16),
  },
});

export default BuyTicketScreen;

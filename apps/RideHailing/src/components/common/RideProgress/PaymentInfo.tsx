import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import WalletIcon from '../../../assets/icons/WalletIcon';

interface PaymentInfoProps {
  amount?: string;
  paymentMode?: string;
}

const PaymentInfo: React.FC<PaymentInfoProps> = ({ amount, paymentMode = 'Cash' }) => {
  return (
    <View style={styles.container}>
      {/* Payment Mode */}
      <View style={styles.section}>
        <Text style={styles.label}>Payment mode:</Text>
        <Text style={styles.value}>{paymentMode}</Text>
      </View>

      {/* Amount */}
      <View style={styles.section}>
        <View style={styles.icon}>
          <WalletIcon size={18} />
        </View>
        <Text style={styles.label}>Amount:</Text>
        <Text style={styles.value}>₹{amount}</Text>
      </View>
    </View>
  );
};

export default PaymentInfo;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    color: '#000',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginLeft: 4,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 4,
  },
});
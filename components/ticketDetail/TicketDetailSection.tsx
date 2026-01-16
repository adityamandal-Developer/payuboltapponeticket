import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../common/Text/CustomText';
import Badge from '../common/Badge/Badge';
import { ms, mvs } from 'react-native-size-matters';

interface TicketDetailSectionProps {
  itemName: string;
  status: string;
  ticketCount: number;
  totalPrice: number;
}

const TicketDetailSection: React.FC<TicketDetailSectionProps> = ({
  itemName,
  status,
  ticketCount,
  totalPrice,
}) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: '100%',
      padding: ms(12),
      borderRadius: ms(8),
      backgroundColor: theme.colors.background,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: ms(4),
      elevation: 2,
      gap: ms(8),
    },
    title: {
      textAlign: 'center',
      marginBottom: mvs(8),
      fontWeight: 'bold',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    valueText: {
      color: theme.colors.primary[500], // teal-600 equivalent
      fontWeight: '500',
    },
  });

  const getBadgeVariant = () => {
    if (status === 'SUCCESSFUL') return 'success';
    if (status === 'CANCELLED') return 'error';
    return 'warning';
  };

  return (
    <View style={styles.container}>
      <CustomText variant="labelLarge" style={styles.title}>
        Ticket Details
      </CustomText>

      <View style={styles.row}>
        <CustomText variant="body1">Ticket Type</CustomText>
        <CustomText variant="body1" style={styles.valueText}>
          {itemName}
        </CustomText>
      </View>

      <View style={styles.row}>
        <CustomText variant="body1">Status</CustomText>
        <Badge text={status} variant={getBadgeVariant()} />
      </View>

      <View style={styles.row}>
        <CustomText variant="body1">Total Tickets</CustomText>
        <CustomText variant="body1" style={styles.valueText}>
          {ticketCount}
        </CustomText>
      </View>

      {(status === 'PAYMENT_FAILED' || status === 'PAYMENT_INITIATED') && (
        <View style={styles.row}>
          <CustomText variant="body1">Amount</CustomText>
          <CustomText variant="body1" style={styles.valueText}>
            ₹{totalPrice || 0}
          </CustomText>
        </View>
      )}
    </View>
  );
};

export default TicketDetailSection;

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../common/Text/CustomText';
import Badge from '../common/Badge/Badge';
import { ms, mvs } from 'react-native-size-matters';
import InfoIcon from '../../assets/icons/InfoIcon';

interface BillingDetailsSectionProps {
    billingDetails: {
        name: string;
        email: string;
        phone: string;
        status: string;
    };
    status: string;
    totalPrice: number;
    cancellationCharges?: number;
    refundAmount?: number;
}

const BillingDetailsSection: React.FC<BillingDetailsSectionProps> = ({
    billingDetails,
    status,
    totalPrice,
    cancellationCharges,
    refundAmount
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
        errorText: {
            color: theme.colors.error[500], // red-500 equivalent
            fontWeight: '500',
        },
    });

    return (
        <View style={styles.container}>
            <CustomText variant="labelLarge" style={styles.title}>
                Billing Details
            </CustomText>

            <View style={styles.row}>
                <CustomText variant="body1">Name</CustomText>
                <CustomText variant="body1" style={styles.valueText}>
                    {billingDetails?.name}
                </CustomText>
            </View>

            <View style={styles.row}>
                <CustomText variant="body1">Phone Number</CustomText>
                <CustomText variant="body1" style={styles.valueText}>
                    {billingDetails?.phone}
                </CustomText>
            </View>

            <View style={styles.row}>
                <CustomText variant="body1">Amount</CustomText>
                <CustomText variant="body1" style={styles.valueText}>
                    ₹{totalPrice || 0}
                </CustomText>
            </View>

            {(status === "CANCELLED" || status === "CANCEL_INITIATED") && (
                <View style={styles.row}>
                    <CustomText variant="body1">Cancellation Charge</CustomText>
                    <CustomText variant="body1" style={styles.errorText}>
                        - ₹{cancellationCharges}
                    </CustomText>
                </View>
            )}

            {!!refundAmount && refundAmount > 0 && (
                <View style={styles.row}>
                    <CustomText variant="body1">Refund Amount</CustomText>
                    <CustomText variant="body1" style={styles.valueText}>
                        ₹{refundAmount}
                    </CustomText>
                </View>
            )}

            <View style={styles.row}>
                <CustomText variant="body1">Status</CustomText>
                <Badge
                    text={billingDetails.status}
                    variant={billingDetails.status === 'PAID' ? 'success' : 'warning'}
                />
            </View>
            {(billingDetails.status === 'REFUND_INITIATED' || billingDetails.status === 'REFUNDED') && (
                <View style={{ flexDirection: 'row', gap: ms(4) }}>
                    <View style={{ marginTop: mvs(4) }}>
                        <InfoIcon size={ms(14)} color={theme.colors.textTertiary} />
                    </View>
                    <CustomText variant="body2" style={{ color: theme.colors.textTertiary, flexShrink: 1 }}>
                        The refund will be processed to your account within 2–3 business days.
                    </CustomText>
                </View>
            )}
        </View>
    );
};

export default BillingDetailsSection;
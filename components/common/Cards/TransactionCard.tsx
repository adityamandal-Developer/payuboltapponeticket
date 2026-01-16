import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Pressable } from 'react-native';
import { CustomText } from '../Text/CustomText';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

interface TransactionCardProps {
    title: string;
    startStation: string;
    destinationStation: string;
    amount: number;
    date: string;
    status: string;
    onPress: () => void;
}

const TransactionCard = React.memo(({
    title,
    startStation,
    destinationStation,
    amount,
    date,
    status,
    onPress
}: TransactionCardProps) => {
    const { theme } = useTheme();

    const getStatusColor = () => {
        switch (status) {
            case 'Successful': return theme.colors.success[500];
            case 'Cancelled': return theme.colors.error[500];
            default: return theme.colors.warning[500];
        }
    };

    const styles = StyleSheet.create({
        cardContainer: {
            borderWidth: 1,
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.gray[300],
            borderRadius: ms(8),
            padding: ms(12),
            marginBottom: mvs(8),
        },
        pressedCard: {
            borderColor: theme.colors.primary[400],
        },
        contentRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        leftColumn: {
            flex: 3.5,
        },
        rightColumn: {
            flex: 1,
            alignItems: 'flex-end',
            paddingRight: ms(8),
        },
        titleText: {
            fontSize: ms(14),
            fontWeight: 'bold',
            marginBottom: mvs(4),
        },
        stationText: {
            fontSize: ms(14),
            marginBottom: mvs(4),
        },
        statusText: {
            fontSize: ms(12),
            fontWeight: 600,
            color: getStatusColor(),
            marginBottom: mvs(4),
        },
        dateText: {
            fontSize: ms(12),
            color: theme.colors.textTertiary,
        },
        amountText: {
            fontSize: ms(16),
            fontWeight: '800',
            color: theme.colors.primary[500],
        },
    });

    return (
        <Pressable onPress={onPress}>
            {({ pressed }) => (
                <View style={[
                    styles.cardContainer,
                    pressed && styles.pressedCard
                ]}>
                    <View style={styles.contentRow}>
                        <View style={styles.leftColumn}>
                            <CustomText variant="body1" style={styles.titleText}>
                                {title}
                            </CustomText>
                            <CustomText variant="body1" style={styles.stationText}>
                                {startStation} → {destinationStation}
                            </CustomText>
                            <CustomText variant="body2" style={styles.statusText}>
                                {status}
                            </CustomText>
                            <CustomText variant="body2" style={styles.dateText}>
                                {date}
                            </CustomText>
                        </View>
                        <View style={styles.rightColumn}>
                            <CustomText variant="body1" style={styles.amountText}>
                                ₹{amount}
                            </CustomText>
                        </View>
                    </View>
                </View>
            )}
        </Pressable>
    );
});

export default TransactionCard;
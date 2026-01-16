import React from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import RightArrowIcon from '../../../assets/icons/RightArrowIcon';
import { formatDateWithTime } from '../../../utils/formatDate';
import { CustomText } from '../../../components/common/Text/CustomText';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

interface RecentCardProps {
    item: {
        startStation: string;
        destinationStation: string;
        createdAt: string;
    };
    onPress: (item: any) => void;
}

const RecentCard = React.memo(({ item, onPress }: RecentCardProps) => {
    const { theme } = useTheme();

    return (
        <Pressable onPress={() => onPress(item)}>
            {({ pressed }) => (
                <View style={[
                    styles.card,
                    {
                        backgroundColor: theme.colors.background,
                        borderColor: theme.colors.border,
                        transform: [{ scale: pressed ? 0.98 : 1 }],
                        elevation: 2
                    }
                ]}>
                    <View style={styles.cardContent}>
                        <View style={styles.stationInfo}>
                            <View style={styles.stationRow}>
                                <CustomText variant="body1" style={styles.stationText}>
                                    {item.startStation}
                                </CustomText>
                                <RightArrowIcon size={ms(18)} color={theme.colors.primary[500]} />
                                <CustomText variant="body1" style={styles.stationText}>
                                    {item.destinationStation}
                                </CustomText>
                            </View>
                            <CustomText variant="caption" style={{ color: theme.colors.textTertiary }}>
                                {formatDateWithTime(item.createdAt)}
                            </CustomText>
                        </View>
                        <Pressable
                            style={({ pressed }) => [
                                styles.buyButton,
                                { borderColor: theme.colors.primary[500] },
                                pressed && { backgroundColor: theme.colors.primary[50], borderColor: theme.colors.primary[300], }
                            ]}
                            onPress={() => onPress(item)}
                        >
                            <Text style={{ fontSize: ms(12), color: theme.colors.primary[500] }}>
                                {'Buy Again'}
                            </Text>
                        </Pressable>
                    </View>
                </View>
            )}
        </Pressable>
    );
});

const styles = StyleSheet.create({
    card: {
        padding: ms(12),
        marginHorizontal: ms(4),
        marginBottom: mvs(12),
        borderRadius: ms(8),
        borderWidth: 1,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    stationInfo: {
        flex: 1,
        gap: mvs(8),
    },
    stationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: ms(4),
    },
    stationText: {
        fontWeight: '600'
    },
    buyButton: {
        borderWidth: 1,
        borderRadius: ms(20),
        paddingHorizontal: ms(12),
        paddingVertical: mvs(6),
    },
});

export default RecentCard;
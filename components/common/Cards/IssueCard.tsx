import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import Badge from '../Badge/Badge';
import { CustomText } from '../Text/CustomText';

interface IssueCardProps {
    startStation: string;
    destinationStation: string;
    date?: string;
    status: string;
    issueCount: number;
    onPress: () => void;
}

const IssueCard = React.memo(({
    startStation,
    destinationStation,
    date,
    status,
    issueCount,
    onPress
}: IssueCardProps) => {
    const { theme } = useTheme();

    const getStatusVariant = () => {
        switch (status) {
            case 'CLOSED': return 'success';
            case 'OPEN': return 'warning';
            default: return 'primary';
        }
    };

    const styles = StyleSheet.create({
        cardContainer: {
            borderWidth: 1,
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.borderLight,
            borderRadius: ms(8),
            padding: ms(12),
            marginBottom: mvs(theme.spacing.s),
        },
        pressedCard: {
            borderColor: theme.colors.primary[400],
        },
        row: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        stationText: {
            fontWeight: 'bold',
            color: theme.colors.text,
            marginBottom: mvs(theme.spacing.xs),
        },
        issueText: {
            color: theme.colors.text,
            marginBottom: mvs(theme.spacing.xs),
        },
        dateText: {
            color: theme.colors.textTertiary,
        },
        statusBadge: {
            paddingHorizontal: ms(theme.spacing.s),
            paddingVertical: mvs(theme.spacing.xs),
            borderRadius: ms(12),
            backgroundColor: getStatusVariant(),
        },
        statusText: {
            fontSize: ms(12),
            color: theme.colors.white,
            fontWeight: '500',
        },
    });

    return (
        <Pressable onPress={onPress}>
            {({ pressed }) => (
                <View style={[
                    styles.cardContainer,
                    pressed && styles.pressedCard
                ]}>
                    <View style={styles.row}>
                        <View >
                            {startStation && (
                                <CustomText variant='labelLarge' style={styles.stationText}>
                                    {startStation} → {destinationStation}
                                </CustomText>
                            )}
                            <CustomText variant='body1' style={styles.issueText}>Issues: {issueCount}</CustomText>
                            {date && <CustomText variant='body2' style={styles.dateText}>{date}</CustomText>}
                        </View>
                        <View >
                            <Badge
                                text={status}
                                variant={getStatusVariant()}
                                size="sm"
                            />
                        </View>
                    </View>
                </View>
            )}
        </Pressable>
    );
});

export default IssueCard;
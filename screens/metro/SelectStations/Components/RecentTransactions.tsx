import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MetroScreens, MetroStackNavigationProp } from '../../../../navigation/metro/MetroStack';
import { useSelectedStationsContext } from '../SelectStationContext';
import RecentCard from '../../../../components/common/Cards/RecentCard';
import { MetroWithTabsStackNavigationProp } from '../../../../navigation/metro/MetroWithTabsStack';
import { CustomText } from '../../../../components/common/Text/CustomText';
import { Button } from '../../../../components/common/Button/Button';
import { useTheme } from '../../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

interface RecentTransactionsDataProps {
    recentTransactionsData: {
        startStation: string;
        destinationStation: string;
        createdAt: string;
    }[];
}

const RecentTransactions = ({ recentTransactionsData }: RecentTransactionsDataProps) => {
    const { theme } = useTheme();
    const { currentCity } = useSelectedStationsContext();
    const { navigate } = useNavigation<MetroWithTabsStackNavigationProp & MetroStackNavigationProp>();

    const handleRecentTransactionPress = (item: any) => {
        navigate(MetroScreens.ChooseTicketType, {
            startStation: item.startStation,
            destinationStation: item.destinationStation,
            cityCode: currentCity?.cityCode || ''
        });
    };

    if (!recentTransactionsData?.length) return null;

    return (
        <View style={{ marginTop: mvs(8), marginHorizontal: ms(16) }}>
            <View style={styles.header}>
                <CustomText variant="labelLarge" style={styles.title}>
                    Your Recent Journeys
                </CustomText>
                <Button
                    variant="link"
                    onPress={() => navigate(MetroScreens.RecentTransactions, { cityCode: currentCity?.cityCode || '' })}
                    textStyle={{ color: theme.colors.primary[500] }}
                    style={styles.viewAllButton}
                >
                    View All
                </Button>
            </View>
            <FlatList
                data={recentTransactionsData}
                renderItem={({ item }) => (
                    <RecentCard item={item} onPress={handleRecentTransactionPress} />
                )}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: mvs(8),
        marginTop: mvs(4)
    },
    title: {
        fontWeight: 'bold',
        fontSize: ms(16),
        paddingHorizontal: ms(4),
    },
    viewAllButton: {
        padding: ms(4),
    },
});

export default RecentTransactions;
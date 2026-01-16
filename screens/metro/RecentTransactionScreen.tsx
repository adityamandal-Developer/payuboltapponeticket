import React from 'react';
import { View, Image, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../../components/common/Header/Header';
import { useFetchGetRecentTransactions } from '../../services/apis/transaction/hooks';
import FooterComponentFlatlist from '../../components/common/Loaders/FooterComponentFlatList';
import Loader from '../../components/common/Loaders/Loader';
import { MetroScreens, MetroStackNavigationProp, MetroStackRouteProp } from '../../navigation/metro/MetroStack';
import RecentCard from '../../components/common/Cards/RecentCard';
import { ms, mvs } from 'react-native-size-matters';
import { useTheme } from '../../theme/ThemeProvider';
import EmptyState from '../../components/common/EmptyState/EmptyState';

const RecentTransactionScreen = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<MetroStackNavigationProp>();
    const { params: { cityCode } } = useRoute<MetroStackRouteProp<MetroScreens.RecentTransactions>>();
    const {
        data: recentTransactions,
        isPending: recentTransactionsLoading,
        fetchNextPage,
        isFetchingNextPage,
        refetch,
        isRefetching,
    } = useFetchGetRecentTransactions({
        cityCode: cityCode || ''
    });

    const recentTransactionsData =
        (recentTransactions?.pages?.map((page) => page?.result || [])?.flat() || [])

    const handleRecentTransactionPress = (item: any) => {
        navigate(MetroScreens.ChooseTicketType, {
            startStation: item.startStation,
            destinationStation: item.destinationStation,
            cityCode: cityCode || ''
        });
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Header
                showBackButton
                showHomeButton={false}
                title="My Recent Journeys"
            />

            {recentTransactionsLoading ? (
                <Loader />
            ) : (
                <FlatList
                    data={recentTransactionsData}
                    ListEmptyComponent={
                        <EmptyState
                            // image={require('../../assets/images/NoData.png')}
                            image={require('../../assets/images/NoDataNewTheme.png')}
                            title="No Issues"
                        // description="You haven't booked any ticket yet"
                        />
                    }
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <RecentCard item={item} onPress={handleRecentTransactionPress} />
                    )}
                    onEndReachedThreshold={0.1}
                    onEndReached={() => fetchNextPage()}
                    ListFooterComponent={<FooterComponentFlatlist isFetchingNextPage={isFetchingNextPage} />}
                    refreshControl={
                        <RefreshControl
                            refreshing={isRefetching}
                            onRefresh={refetch}
                        />
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: mvs(40),
    },
    emptyImage: {
        width: ms(300),
        height: mvs(250),
        alignSelf: 'center',
    },
    emptyText: {
        marginTop: mvs(16),
    },
    listContent: {
        paddingHorizontal: ms(16),
        paddingTop: mvs(16),
    },
});

export default RecentTransactionScreen;
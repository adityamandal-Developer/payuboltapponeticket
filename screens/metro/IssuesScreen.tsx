import React, { useState } from 'react';
import {
    View,
    FlatList,
    RefreshControl,
    StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/common/Header/Header';
import IssueCard from '../../components/common/Cards/IssueCard';
import { MetroScreens } from '../../navigation/metro/MetroStack';
import { useFetchGetAllMetroIssues } from '../../services/apis/metro/issue/hooks';
import Loader from '../../components/common/Loaders/Loader';
import FooterComponentFlatlist from '../../components/common/Loaders/FooterComponentFlatList';
import { formatDateWithTime } from '../../utils/formatDate';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import Tabs2 from '../../components/common/Tabs/Tabs2';
import { AuthScreens, AuthStackNavigationProp } from '../../navigation/AuthStack';

const IssuesScreen = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<AuthStackNavigationProp>();
    const [selectedTab, setSelectedTab] = useState('');

    const { data: allIssues, isLoading: allIssuesLoading, fetchNextPage, isFetchingNextPage, refetch, isRefetching } = useFetchGetAllMetroIssues({ status: selectedTab });

    const allIssuesData = allIssues?.pages?.map(page => page?.allIssues || [])?.flat() || [];

    const sortedIssuesData = allIssuesData.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateB - dateA; // Newest on top
    });

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        contentContainer: {
            paddingHorizontal: ms(theme.spacing.m),
            paddingVertical: mvs(theme.spacing.m),
        },
        emptyContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: mvs(theme.spacing.xl),
        },
        emptyImage: {
            width: ms(300),
            height: mvs(250),
            alignSelf: 'center',
        },
        emptyText: {
            fontSize: ms(16),
            color: theme.colors.primary[500],
            fontWeight: '600',
            marginTop: mvs(theme.spacing.m),
        },
        listContainer: {
            paddingHorizontal: ms(theme.spacing.m),
        },
    });

    return (
        <View style={styles.container}>
            {/* Header */}
            <Header
                showBackButton
                showHomeButton={false}
                title="Issues"
            />

            <View style={styles.contentContainer}>
                <Tabs2
                    tabs={[
                        { id: '', title: 'All' },
                        { id: 'OPEN', title: 'Open' },
                        { id: 'CLOSED', title: 'Closed' },
                    ]}
                    activeTab={selectedTab}
                    onChange={setSelectedTab}
                />
            </View>

            {allIssuesLoading ? (
                <Loader />
            ) : (
                <FlatList
                    data={sortedIssuesData}
                    ListEmptyComponent={
                        <EmptyState
                            // image={require('../../assets/images/NoData.png')}
                            image={require('../../assets/images/NoDataNewTheme.png')}
                            title="No Issues"
                        // description="You haven't reported any issues yet"
                        />
                    }
                    style={styles.listContainer}
                    renderItem={({ item }) => (
                        <IssueCard
                            date={formatDateWithTime(item.createdAt)}
                            onPress={() => navigate(AuthScreens.MetroStack,{screen: MetroScreens.IssueDetails, params: {transaction_id: item._id}})}
                            status={item.status}
                            startStation={item.startStation}
                            destinationStation={item.destinationStation}
                            issueCount={item.issueCount}
                        />
                    )}
                    onEndReachedThreshold={0.1}
                    onEndReached={() => fetchNextPage()}
                    ListFooterComponent={<FooterComponentFlatlist isFetchingNextPage={isFetchingNextPage} />}
                    refreshControl={
                        <RefreshControl
                            refreshing={isRefetching}
                            onRefresh={refetch}
                            colors={[theme.colors.primary[500]]}
                            tintColor={theme.colors.primary[500]}
                        />
                    }
                />
            )}
        </View>
    );
};

export default IssuesScreen;
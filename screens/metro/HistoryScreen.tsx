import React, { useEffect, useState } from 'react';
import {
    View,
    FlatList,
    RefreshControl,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Pressable,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import TransactionCard from '../../components/common/Cards/TransactionCard';
import Header from '../../components/common/Header/Header';
import { useFetchGetAllTransactions } from '../../services/apis/transaction/hooks';
import { formatDateWithTime } from '../../utils/formatDate';
import FooterComponentFlatlist from '../../components/common/Loaders/FooterComponentFlatList';
import Loader from '../../components/common/Loaders/Loader';
import FilterIcon from '../../assets/icons/FilterIcon';
import { MetroWithTabsScreens, MetroWithTabsStackNavigationProp } from '../../navigation/metro/MetroWithTabsStack';
import { CustomText } from '../../components/common/Text/CustomText';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import Tabs2 from '../../components/common/Tabs/Tabs2';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import CloseIcon from '../../assets/icons/CloseIcon';
import { HistoryScreens, HistoryStackRouteProp } from '../../navigation/metro/HistoryStack';
import { OfflineScreens, OfflineStackNavigationProp, OfflineStackRouteProp } from '../../navigation/OfflineStack';
import { GetAllTransactionsApiResponse } from '../../services/apis/transaction/types';
import { loadData } from '../../utils/StorageHelper';

const cities = [
    { label: 'Delhi', value: 'std:011' },
    { label: 'Mumbai', value: 'std:022' },
    { label: 'Bangalore', value: 'std:080' },
];

const HistoryScreen = () => {
    const { theme } = useTheme();
    const { navigate, goBack } = useNavigation<MetroWithTabsStackNavigationProp & OfflineStackNavigationProp>();
    const { params } = useRoute<OfflineStackRouteProp<OfflineScreens.History>>();
    const [selectedTab, setSelectedTab] = useState('');
    const [selectedCity, setSelectedCity] = useState<string>('');
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [offlineData, setOfflineData] = useState<GetAllTransactionsApiResponse["transactions"]>([]);

    const {
        data: allTransactions,
        isPending: allTransactionsLoading,
        fetchNextPage,
        isFetchingNextPage,
        refetch,
        isRefetching,
    } = useFetchGetAllTransactions({ status: selectedTab, cityCode: selectedCity });

    const allTransactionsData = allTransactions?.pages?.map((page) => page?.transactions || [])?.flat() || [];

    const handleFilterReset = () => {
        setSelectedCity('');
        setShowFilterModal(false);
    };

    const loadOffilneData = async () => {
        const data = await loadData("MY_TICKETS");
        setOfflineData(data)
    }

    useEffect(() => {
        if (params?.isOffline) {
            loadOffilneData();
        }
    }, [params?.isOffline]);

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        tabsContainer: {
            paddingHorizontal: ms(16),
            paddingVertical: mvs(20),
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
        listContainer: {
            paddingHorizontal: ms(16),
        },
        filterButton: {
            padding: ms(8),
        },
        modalContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
        },
        modalContent: {
            width: '80%',
            backgroundColor: theme.colors.backdrop,
            borderRadius: ms(8),
            padding: ms(16),
        },
        modalTitle: {
            fontSize: ms(16),
            fontWeight: 'bold',
            marginBottom: mvs(16),
        },
        filterOption: {
            paddingVertical: mvs(12),
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.borderLight,
        },
        filterOptionText: {
            fontSize: ms(14),
        },
        resetButton: {
            marginTop: mvs(16),
            paddingVertical: mvs(12),
            alignItems: 'center',
        },
        resetButtonText: {
            color: theme.colors.error[500],
            fontWeight: 'bold',
        },
        selectedOption: {
            backgroundColor: theme.colors.surfaceVariant,
            borderLeftWidth: 3,
            borderLeftColor: theme.colors.primary[500],
            paddingLeft: ms(13), // 16 - 3 border
        },
    });
    const isCitySelected = (cityValue: string) => selectedCity === cityValue;

    return (
        <View style={styles.container}>
            <Header
                showBackButton={!params?.isOffline ? true : false}
                onBackPress={goBack}
                title="My Tickets"
                showHomeButton={!params?.isOffline ? true : false}
                rightComponent={
                    params?.isOffline ?
                        null
                        :
                        <Pressable
                            style={styles.filterButton}
                            onPress={() => setShowFilterModal(true)}
                        >
                            <FilterIcon size={ms(22)} color={theme.colors.text} />
                        </Pressable>
                }
            />

            {!params?.isOffline && <View style={styles.tabsContainer}>
                <Tabs2
                    tabs={[
                        { id: '', title: 'All' },
                        { id: 'SUCCESSFUL', title: 'Successful' },
                        { id: 'CANCELLED', title: 'Cancelled' },
                    ]}
                    activeTab={selectedTab}
                    onChange={setSelectedTab}
                />
            </View>}
            {!!params?.isOffline && <View style={{ paddingVertical: mvs(20) }}></View>}
            {(allTransactionsLoading && !params?.isOffline) ? (
                <Loader />
            ) : (
                <FlatList
                    data={params?.isOffline ? offlineData : allTransactionsData}
                    ListEmptyComponent={
                        <EmptyState
                            image={require('../../assets/images/NoDataNewTheme.png')}
                            title="No Tickets"
                        />
                    }
                    keyExtractor={(item) => item._id.toString()}
                    style={styles.listContainer}
                    renderItem={({ item }) => (
                        <TransactionCard
                            title={`Purchase of ${item?.city} Metro QR Ticket`}
                            startStation={item.startStation}
                            destinationStation={item.destinationStation}
                            amount={item?.totalPrice || 0}
                            date={formatDateWithTime(item.createdAt)}
                            status={item.status}
                            onPress={() => {
                                if (!params?.isOffline) {
                                    navigate(MetroWithTabsScreens.TicketDetails, { transaction_id: item._id })
                                } else {
                                    navigate(OfflineScreens.TicketDetails, { transaction_id: item._id, isOffline: params?.isOffline || false })
                                }
                            }
                            }
                        />
                    )}
                    onEndReachedThreshold={0.1}
                    onEndReached={() => !params?.isOffline && fetchNextPage()}
                    ListFooterComponent={<FooterComponentFlatlist isFetchingNextPage={isFetchingNextPage} />}
                    refreshControl={<RefreshControl refreshing={!params?.isOffline && isRefetching} onRefresh={() => !params?.isOffline && refetch()} />}
                />
            )}

            <Modal
                visible={showFilterModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowFilterModal(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <CustomText variant="heading3" style={styles.modalTitle}>
                                Filter by City
                            </CustomText>
                            <TouchableOpacity style={{ padding: ms(4) }} onPress={() => setShowFilterModal(false)}>
                                <CloseIcon color={theme.colors.text} />
                            </TouchableOpacity>
                        </View>

                        {cities.map((city) => (
                            <Pressable
                                key={city.value}
                                style={[
                                    styles.filterOption,
                                    isCitySelected(city.value) && styles.selectedOption
                                ]}
                                onPress={() => setSelectedCity(city.value)}
                            >
                                <CustomText variant="body1"
                                    style={[
                                        styles.filterOptionText,
                                        isCitySelected(city.value) ? { fontWeight: '600' } : {}
                                    ]}>
                                    {city.label}
                                </CustomText>
                            </Pressable>
                        ))}

                        <Pressable
                            style={styles.resetButton}
                            onPress={handleFilterReset}
                        >
                            <CustomText variant="body1" style={styles.resetButtonText}>
                                Clear All Filters
                            </CustomText>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default HistoryScreen;
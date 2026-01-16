import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ms, mvs } from 'react-native-size-matters';
import TypeCard from '../../components/common/Cards/TypeCard';
import Header from '../../components/common/Header/Header';
import FullScreenLoader from '../../components/common/Loaders/FullScreenLoader';
import { MetroScreens, MetroStackNavigationProp, MetroStackRouteProp } from '../../navigation/metro/MetroStack';
import { useFetchGetMetroFares } from '../../services/apis/metro/fare/hooks';
import { GetMetroFaresApiResponse } from '../../services/apis/metro/fare/types';
import Toast from 'react-native-toast-message';

const ChooseTicketTypeScreen = () => {
    const { theme } = useTheme();
    const { navigate, goBack, replace } = useNavigation<MetroStackNavigationProp>();
    const { params: { startStation, destinationStation, cityCode } } = useRoute<MetroStackRouteProp<MetroScreens.ChooseTicketType>>();

    const { data: items, isLoading: itemsLoading, isRefetching, refetch } = useFetchGetMetroFares({
        startStation,
        destinationStation,
        cityCode
    });

    const [localLoading, setLocalLoading] = useState(true);
    const [isSingleProvider, setIsSingleProvider] = useState(true);

    const handleTicketTypeSelect = (item: GetMetroFaresApiResponse["result"][number]) => {
        navigate(MetroScreens.BuyTicket, {
            startStation,
            destinationStation,
            item,
            cityCode,
            isSingleProvider
        });
    };

    useEffect(() => {
        if (!itemsLoading) {
            if (items?.result) {
                if (items.result.length === 1) {
                    replace(MetroScreens.BuyTicket, {
                        startStation,
                        destinationStation,
                        cityCode,
                        item: items.result[0],
                        isSingleProvider
                    });
                } else if (items.result.length === 0) {
                    goBack();
                    Toast.show({
                        type: "error",
                        text1: "No Provider is available"
                    });
                } else {
                    setIsSingleProvider(false);
                    setLocalLoading(false);
                }
            } else {
                goBack();
                Toast.show({
                    type: "error",
                    text1: items?.message || "Data not fetched properly"
                });
            }
        }
    }, [items, itemsLoading]);

    if (localLoading || itemsLoading) {
        return <FullScreenLoader />;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Header
                showBackButton
                title="Choose Ticket Type"
                onBackPress={goBack}
            />

            <FlatList
                style={styles.list}
                contentContainerStyle={styles.listContent}
                data={items?.result || []}
                keyExtractor={(item) => item.itemName}
                renderItem={({ item }) => {
                    return (
                        <TypeCard
                            style={styles.card}
                            imageSource={require('../../assets/images/single_journey.png')}
                            title={item.itemName}
                            description={''}
                            showArrow={true}
                            onPress={() => handleTicketTypeSelect(item)}
                        />
                    );
                }}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefetching}
                        onRefresh={refetch}
                        colors={[theme.colors.primary[500]]}
                    // tintColor={theme.colors.primary}
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        marginTop: mvs(20),
    },
    listContent: {
        paddingHorizontal: ms(24),
    },
    card: {
        marginVertical: mvs(8),
    },
});

export default ChooseTicketTypeScreen;
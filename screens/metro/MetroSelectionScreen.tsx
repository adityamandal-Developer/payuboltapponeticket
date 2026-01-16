import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import Header from '../../components/common/Header/Header';
import FullScreenLoader from '../../components/common/Loaders/FullScreenLoader';
import { useFetchAllCities, useMutateSelectCity } from '../../services/apis/city/hooks';
import { MetroTabScreens } from '../../navigation/metro/MetroTabs';
import { MetroScreens } from '../../navigation/metro/MetroStack';
import { MetroWithTabsScreens } from '../../navigation/metro/MetroWithTabsStack';
import TransportationCard from '../../components/common/Cards/TransportationCard';
import PoweredBy from '../../components/common/PoweredBy/PoweredBy';
import { AuthScreens, AuthStackNavigationProp } from '../../navigation/AuthStack';

const MetroSelectionScreen = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<AuthStackNavigationProp>();
    const { mutateAsync: selectCity, isPending: selectCityLoading } = useMutateSelectCity(data => {
        if (data.status === 'success') {
            console.log("City selected:", data);
            navigate(AuthScreens.MetroStack, {
                screen: MetroScreens.MetroTabs,
                params: {
                    screen: MetroTabScreens.MetroWithTabsStack,
                    params: {
                        screen: MetroWithTabsScreens.SelectStations,
                        params: {}
                    },
                    pop: true,
                },
                pop: true,
            });
        }
    });

    const { data: allCities, isLoading: allCitiesLoading } = useFetchAllCities({});

    if (allCitiesLoading) {
        return <FullScreenLoader />;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Header
                showHomeButton={false}
                title='Select Metro'
            />

            <FlatList
                style={styles.list}
                contentContainerStyle={{ paddingBottom: mvs(16) }}
                data={allCities?.cities || []}
                keyExtractor={item => item._id}
                renderItem={({ item }) => (
                    <TransportationCard
                        style={styles.card}
                        label={item.name}
                        desc={`${item.is_active ? `Book QR tickets for ${item.description}` : item.description}`}
                        image={item.image}
                        imageSize={50}
                        onPress={() => selectCity({ cityCode: item.cityCode })}
                        disabled={selectCityLoading || !item.is_active}
                    />
                )}
            />

            <View style={styles.footer}>
                <PoweredBy />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        marginTop: mvs(32),
        paddingHorizontal: ms(24),
    },
    card: {
        marginVertical: mvs(8),
    },
    footer: {
        paddingVertical: mvs(12),
    }
});

export default MetroSelectionScreen;
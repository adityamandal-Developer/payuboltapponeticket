import React from 'react';
import { View, StyleSheet } from 'react-native';
import Header from '../../../components/common/Header/Header';
import ToAndFromStations from './Components/ToAndFromStations';
import { useSelectedStationsContext } from './SelectStationContext';
import FooterButton from './Components/FooterButton';
import FullScreenLoader from '../../../components/common/Loaders/FullScreenLoader';
import RecentTransactions from './Components/RecentTransactions';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import PoweredBy from '../../../components/common/PoweredBy/PoweredBy';

const SelectStations = () => {
    const { theme } = useTheme();
    const { loading, recentTransactions } = useSelectedStationsContext();

    const recentTransactionsData =
        (recentTransactions?.pages?.map((page) => page?.result || [])?.flat() || [])
            .sort(({ a, b }: any) => (b?.createdAt) - (a?.createdAt))
            .slice(0, 3);

    if (loading) {
        return <FullScreenLoader />;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Header
                showHomeButton={false}
                showChooseCity
                title='Select Stations'
            />

            <View style={{ flex: 1, justifyContent: 'space-between' }}>
                <View>
                    <View style={[
                        styles.stationsContainer,
                        {
                            backgroundColor: theme.colors.background,
                            shadowColor: theme.colors.shadow
                        }
                    ]}>
                        <ToAndFromStations />
                        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
                        <FooterButton />
                    </View>

                    <RecentTransactions recentTransactionsData={recentTransactionsData} />
                </View>

                <View style={styles.footer}>
                    <PoweredBy />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    stationsContainer: {
        paddingHorizontal: ms(12),
        marginTop: mvs(24),
        borderRadius: ms(8),
        width: '90%',
        alignSelf: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: ms(4),
        elevation: 2,
    },
    divider: {
        height: 1,
        width: '100%',
    },
    footer: {
        paddingVertical: mvs(12),
    }
});

export default SelectStations;
import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../theme/ThemeProvider';
import { useFetchCurrectCity } from '../../../../services/apis/city/hooks';
import { useFetchGetMetroStations } from '../../../../services/apis/metro/stations/hooks';
import { useChooseStationContext } from '../ChooseStationContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AuthScreens, AuthStackNavigationProp } from '../../../../navigation/AuthStack';
import { MetroScreens, MetroStackRouteProp } from '../../../../navigation/metro/MetroStack';
import { MetroTabScreens } from '../../../../navigation/metro/MetroTabs';
import { MetroWithTabsScreens } from '../../../../navigation/metro/MetroWithTabsStack';
import FullScreenLoader from '../../../../components/common/Loaders/FullScreenLoader';
import { CustomText } from '../../../../components/common/Text/CustomText';
import { ms, mvs } from 'react-native-size-matters';
import { consoleFunc } from '../../../../utils/consoleFunc';

const StationList = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<AuthStackNavigationProp>();
    const { params: { type, from, to } } = useRoute<MetroStackRouteProp<MetroScreens.ChooseStation>>();
    const { search } = useChooseStationContext();

    const { data: currentCity, isLoading: currentCityLoading } = useFetchCurrectCity({});
    const { data: stations, isLoading: stationsLoading } = useFetchGetMetroStations({
        cityCode: currentCity?.cityCode || "std:011"
    });

    const stationsData = () => {
        if (!stations?.stations) return [];
        return stations.stations.filter(s => {
            let condition: boolean;
            if (from) {
                condition = (s.name.toLowerCase().trim().includes(search.toLowerCase().trim()) && from !== s.name);
            } else {
                condition = s.name.toLowerCase().trim().includes(search.toLowerCase().trim());
            }
            return condition;
        }) || [];
    };

    const handleStationClick = (name: string) => {
        if (type === "FROM") {
            navigate(AuthScreens.MetroStack, {
                screen: MetroScreens.MetroTabs,
                params: {
                    screen: MetroTabScreens.MetroWithTabsStack,
                    params: {
                        screen: MetroWithTabsScreens.SelectStations,
                        params: { from: name, to: to !== name ? to : undefined },
                        pop: true,
                    }
                },
                pop: true,
            });
        } else {
            navigate(AuthScreens.MetroStack, {
                screen: MetroScreens.MetroTabs,
                params: {
                    screen: MetroTabScreens.MetroWithTabsStack,
                    params: {
                        screen: MetroWithTabsScreens.SelectStations,
                        params: { from, to: name }
                    },
                    pop: true,
                },
                pop: true,
            });
        }
    };

    if (currentCityLoading || stationsLoading) {
        return <FullScreenLoader />;
    }

    return (
        <View style={[styles.container, {
            backgroundColor: theme.colors.background,
            paddingHorizontal: ms(20),
            // marginTop: mvs(8),
            paddingVertical: mvs(2),
        }]}>
            <FlatList
                data={stationsData()}
                keyExtractor={(item, index) => item.name}
                keyboardShouldPersistTaps="always"
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => handleStationClick(item.name)}>
                        <View style={styles.itemContainer}>
                            <CustomText variant="body1" style={styles.stationName}>
                                {item.name}
                            </CustomText>
                            <View style={styles.lineColorsContainer}>
                                {item.lineColor?.map((color, index) => (
                                    <View key={color} style={[styles.dot, { backgroundColor: color }]} />
                                ))}
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
                    </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: mvs(12),
    },
    stationName: {
        fontWeight: '500',
    },
    lineColorsContainer: {
        flexDirection: 'row',
        gap: ms(4)
    },
    dot: {
        width: ms(12),
        height: ms(12),
        borderRadius: ms(6),
    },
    divider: {
        height: 1,
        marginTop: mvs(4),
    },
});

export default StationList;
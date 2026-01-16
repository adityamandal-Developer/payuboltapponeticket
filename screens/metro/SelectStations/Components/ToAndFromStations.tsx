import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AuthScreens, AuthStackNavigationProp } from '../../../../navigation/AuthStack';
import { MetroScreenParams, MetroScreens } from '../../../../navigation/metro/MetroStack';
import { MetroWithTabsScreens, MetroWithTabsStackRouteProp } from '../../../../navigation/metro/MetroWithTabsStack';
import { MetroTabScreens } from '../../../../navigation/metro/MetroTabs';
import MetroIcon from '../../../../assets/icons/MetroIcon';
import SwapIcon from '../../../../assets/icons/SwapIcon';
import { CustomText } from '../../../../components/common/Text/CustomText';
import { useTheme } from '../../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { Button } from '../../../../components/common/Button/Button';

const ToAndFromStations = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<AuthStackNavigationProp>();
    const { params } = useRoute<MetroWithTabsStackRouteProp<MetroWithTabsScreens.SelectStations>>();

    const handleStationClick = (type: MetroScreenParams["ChooseStation"]["type"]) => {
        if (type === "TO" && !params?.from) return;
        navigate(AuthScreens.MetroStack, {
            screen: MetroScreens.ChooseStation,
            params: {
                type,
                from: params?.from,
                to: params?.to
            }
        });
    };

    const handleSwapStations = () => {
        if (!params?.from || !params?.to) return;

        navigate(AuthScreens.MetroStack, {
            screen: MetroScreens.MetroTabs,
            params: {
                screen: MetroTabScreens.MetroWithTabsStack,
                params: {
                    screen: MetroWithTabsScreens.SelectStations,
                    params: {
                        from: params.to,
                        to: params.from,
                    }
                }
            }
        });
    };

    const fromColor = params?.from ? theme.colors.primary[500] : theme.colors.textTertiary;
    const toColor = params?.to ? theme.colors.primary[500] : theme.colors.textTertiary;
    const swapButtonBg = params?.from && params?.to ? theme.colors.primary[500] : theme.colors.surfaceVariant;
    const swapButtonDisabled = !params?.from || !params?.to;

    return (
        <View style={styles.container}>
            {/* From Station */}
            <TouchableOpacity onPress={() => handleStationClick("FROM")}>
                <View style={styles.stationRow}>
                    <MetroIcon size={ms(20)} color={fromColor} />
                    <CustomText
                        variant="body1"
                        style={[
                            styles.stationText,
                            { color: params?.from ? theme.colors.text : theme.colors.textTertiary }
                        ]}
                    >
                        {params?.from || "Source"}
                    </CustomText>
                </View>
            </TouchableOpacity>

            <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

            {/* To Station */}
            <TouchableOpacity onPress={() => handleStationClick("TO")}>
                <View style={styles.stationRow}>
                    <MetroIcon size={ms(20)} color={toColor} />
                    <CustomText
                        variant="body1"
                        style={[
                            styles.stationText,
                            { color: params?.to ? theme.colors.text : theme.colors.textTertiary }
                        ]}
                    >
                        {params?.to || "Destination"}
                    </CustomText>
                </View>
            </TouchableOpacity>

            {/* Floating Swap Button */}
            <View style={styles.swapButtonContainer}>
                <Button
                    variant="text"
                    size='sm'
                    onPress={handleSwapStations}
                    disabled={swapButtonDisabled}
                    style={{
                        borderRadius: ms(18),
                        paddingHorizontal: ms(12),
                        backgroundColor: swapButtonBg,
                        opacity: swapButtonDisabled ? 0.7 : 1,
                        shadowColor: theme.colors.shadow,
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.2,
                        shadowRadius: 2,
                        elevation: 2,
                    }}
                >
                    <SwapIcon
                        size={ms(14)}
                        color={swapButtonDisabled ? theme.colors.textTertiary : theme.colors.white}
                    />
                </Button>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    stationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: mvs(16),
        gap: ms(8),
    },
    stationText: {
        fontWeight: '500',
    },
    divider: {
        height: 1,
        width: '100%',
    },
    swapButtonContainer: {
        position: 'absolute',
        right: ms(8),
        top: '50%',
        marginTop: mvs(-20),
        zIndex: 10,
    },
});


export default ToAndFromStations;
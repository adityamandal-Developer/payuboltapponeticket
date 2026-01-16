import React from 'react';
import { useSelectedStationsContext } from '../SelectStationContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MetroWithTabsScreens, MetroWithTabsStackNavigationProp, MetroWithTabsStackRouteProp } from '../../../../navigation/metro/MetroWithTabsStack';
import { MetroScreens, MetroStackNavigationProp } from '../../../../navigation/metro/MetroStack';
import { Button } from '../../../../components/common/Button/Button';
import { useTheme } from '../../../../theme/ThemeProvider';
import { mvs } from 'react-native-size-matters';
import { StyleSheet } from 'react-native';

const FooterButton = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<MetroWithTabsStackNavigationProp & MetroStackNavigationProp>();
    const { currentCity } = useSelectedStationsContext();
    const { params } = useRoute<MetroWithTabsStackRouteProp<MetroWithTabsScreens.SelectStations>>();

    const handleProceed = () => {
        navigate(MetroScreens.ChooseTicketType, {
            startStation: params?.from || "",
            destinationStation: params?.to || "",
            cityCode: currentCity?.cityCode || "std:011",
        });
    };

    const isDisabled = !params?.from || !params?.to;

    return (
        <Button
            variant="primary"
            size='lg'
            onPress={handleProceed}
            disabled={isDisabled}
            style={styles.button}
        // textStyle={isDisabled ? { color: theme.colors.textTertiary } : undefined}
        >
            Proceed
        </Button>
    );
};

const styles = StyleSheet.create({
    button: {
        marginTop: mvs(16),
        marginBottom: mvs(16),
    },
});

export default FooterButton;
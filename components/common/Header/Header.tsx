import React from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    ActivityIndicator,
    Platform
} from 'react-native';
import BackIcon from '../../../assets/icons/BackIcon';
import { useNavigation } from '@react-navigation/native';
import HomeIcon from '../../../assets/icons/HomeIcon';
import { MetroScreens, MetroStackNavigationProp } from '../../../navigation/metro/MetroStack';
import { useFetchCurrectCity } from '../../../services/apis/city/hooks';
import { MetroWithTabsScreens, MetroWithTabsStackNavigationProp } from '../../../navigation/metro/MetroWithTabsStack';
import RefreshIcon from '../../../assets/icons/RefreshIcon';
import { Avatar } from '../Avatar/Avatar';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

interface HeaderProps {
    title?: string;
    showBackButton?: boolean;
    showHomeButton?: boolean;
    showChooseCity?: boolean;
    chatHeader?: boolean;
    onBackPress?: () => void;
    onRefresh?: () => void;
    isRefetching?: boolean;
    rightComponent?: React.ReactNode;
    leftComponent?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
    title,
    showBackButton = true,
    showHomeButton = true,
    showChooseCity = false,
    chatHeader = false,
    onBackPress,
    onRefresh,
    isRefetching,
    rightComponent,
    leftComponent,
}) => {
    const { theme } = useTheme();
    const { navigate, goBack } = useNavigation<MetroStackNavigationProp & MetroWithTabsStackNavigationProp>();
    const { data: currectCity, isLoading: currectCityLoading } = useFetchCurrectCity({});

    const handleGoBack = () => {
        if (onBackPress) {
            onBackPress();
        } else {
            goBack();
        }
    };

    const styles = StyleSheet.create({
        container: {
            zIndex: 9999,
            paddingHorizontal: ms(16),
            paddingBottom: mvs(8),
            paddingTop: Platform.OS === 'ios' ? mvs(12) : mvs(12),
            backgroundColor: theme.colors.background,
            shadowColor: theme.colors.shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 4,
            flexDirection: 'row',
            justifyContent: chatHeader ? 'flex-start' : 'space-between',
            alignItems: 'center',
        },
        chatHeaderContainer: {
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        leftContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        avatarContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: ms(12),
        },
        avatarTextContainer: {
            marginLeft: ms(12),
        },
        title: {
            fontSize: ms(18),
            fontWeight: 'bold',
            color: theme.colors.text,
        },
        subtitle: {
            fontSize: ms(14),
            color: theme.colors.textSecondary,
        },
        button: {
            paddingHorizontal: ms(8),
            paddingVertical: mvs(4),
            borderRadius: ms(20),
        },
        pressedButton: {
            backgroundColor: theme.colors.surfaceVariant,
        },
        cityButton: {
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: ms(20),
            paddingHorizontal: ms(12),
            paddingVertical: mvs(6),
            marginLeft: ms(-40),
            marginRight: ms(-8)
        },
        pressedCityButton: {
            backgroundColor: theme.colors.surfaceVariant,
            borderColor: theme.colors.primary[300],
        },
        cityButtonText: {
            fontSize: ms(12),
            color: theme.colors.text,
        },
        emptySpace: {
            width: ms(40),
            // height: mvs(40),
        },
    });

    return (
        <View style={styles.container}>
            {/* Chat Header Style */}
            {chatHeader ? (
                <View style={styles.chatHeaderContainer}>
                    <View style={styles.leftContainer}>
                        <Pressable
                            onPress={handleGoBack}
                            style={({ pressed }) => [
                                styles.button,
                                pressed && styles.pressedButton
                            ]}
                        >
                            <BackIcon size={ms(20)} color={theme.colors.text} />
                        </Pressable>
                        <View style={styles.avatarContainer}>
                            <Avatar
                                size={mvs(40)}
                                initials="SA"
                                backgroundColor={theme.colors.primary[500]}
                            />
                            <View style={styles.avatarTextContainer}>
                                <Text style={styles.title}>Support Agent</Text>
                                <Text style={styles.subtitle}>Online</Text>
                            </View>
                        </View>
                    </View>
                    <Pressable
                        onPress={onRefresh}
                        disabled={isRefetching}
                        style={({ pressed }) => [
                            styles.button,
                            pressed && styles.pressedButton
                        ]}
                    >
                        {isRefetching ? (
                            <ActivityIndicator size="small" color={theme.colors.primary[500]} />
                        ) : (
                            <RefreshIcon size={ms(23)} color={theme.colors.text} />
                        )}
                    </Pressable>
                </View>
            ) : (
                <>
                    {/* Left Component or Back Button */}
                    {leftComponent ? (
                        <View>{leftComponent}</View>
                    ) : showBackButton ? (
                        <Pressable
                            onPress={handleGoBack}
                            style={({ pressed }) => [
                                styles.button,
                                pressed && styles.pressedButton
                            ]}
                        >
                            <BackIcon size={ms(24)} color={theme.colors.text} />
                        </Pressable>
                    ) : (
                        <View style={styles.emptySpace} />
                    )}

                    {/* Title */}
                    {title ? (
                        <Text style={styles.title}>{title}</Text>
                    ) : (
                        <View style={{ width: ms(32) }} />
                    )}

                    {/* Right Component or Default Options */}
                    {rightComponent ? (
                        <View>{rightComponent}</View>
                    ) : showHomeButton ? (
                        <Pressable
                            onPress={() => navigate(MetroWithTabsScreens.SelectStations, {})}
                            style={({ pressed }) => [
                                styles.button,
                                pressed && styles.pressedButton
                            ]}
                        >
                            <HomeIcon size={ms(28)} color={theme.colors.text} />
                        </Pressable>
                    ) : showChooseCity ? (
                        <Pressable
                            style={({ pressed }) => [
                                styles.cityButton,
                                pressed && styles.pressedCityButton
                            ]}
                            onPress={() => navigate(MetroScreens.MetroSelection)}
                        >
                            {currectCityLoading ? (
                                <ActivityIndicator size="small" color={theme.colors.primary[500]} />
                            ) : (
                                <Text style={styles.cityButtonText}>
                                    {currectCity?.currectCity || 'Choose City'}
                                </Text>
                            )}
                        </Pressable>
                    ) : (
                        <View style={styles.emptySpace} />
                    )}
                </>
            )}
        </View>
    );
};

export default Header;
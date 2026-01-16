import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ms, mvs } from 'react-native-size-matters';
import { useTheme } from '../../../../theme/ThemeProvider';
import ChevronRightIcon from '../../../../assets/icons/ChevronRightIcon';
import { CustomText } from '../../../../components/common/Text/CustomText';

interface MenuItemProps {
    title: string;
    icon: React.ReactNode;
    onPress: () => void;
    description?: string;
    showChevron?: boolean;
    isLast?: boolean;
}

export const MenuItem: React.FC<MenuItemProps> = ({
    title,
    icon,
    onPress,
    description,
    showChevron = true,
    isLast = false,
}) => {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.container,
                {
                    backgroundColor: pressed ? theme.colors.surfaceVariant : theme.colors.background,
                },
            ]}
        >
            <View style={styles.content}>
                <View style={styles.iconContainer}>{icon}</View>
                <View style={styles.textContainer}>
                    <CustomText variant='body1'>{title}</CustomText>
                    {description && (
                        <CustomText variant='body2' style={{ marginTop: mvs(4), color: theme.colors.textSecondary }}>
                            {description}
                        </CustomText>
                    )}
                </View>
                {showChevron && (
                    <View style={styles.chevronContainer}>
                        <ChevronRightIcon size={ms(18)} color={theme.colors.textTertiary} />
                    </View>
                )}
            </View>
            {!isLast && (
                <View
                    style={[
                        styles.divider,
                        { backgroundColor: theme.colors.borderLight },
                    ]}
                />
            )}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: mvs(16),
        paddingHorizontal: ms(8),
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    iconContainer: {
        marginRight: ms(16),
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: ms(14),
        fontWeight: '400',
    },
    description: {
        fontSize: ms(12),
        marginTop: mvs(4),
    },
    chevronContainer: {
        marginLeft: ms(8),
    },
    divider: {
        height: 1,
        marginTop: mvs(16),
    },
});
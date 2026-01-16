import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

interface CategoryButtonProps {
    label: string;
    isActive: boolean;
    onPress: () => void;
    activeColor?: string;
    inactiveColor?: string;
    textSize?: number;
    customStyle?: object;
}

export const CategoryButton: React.FC<CategoryButtonProps> = ({
    label,
    isActive,
    onPress,
    activeColor,
    inactiveColor,
    textSize = 14,
    customStyle = {},
}) => {
    const { theme } = useTheme();

    const styles = StyleSheet.create({
        container: {
            paddingHorizontal: ms(theme.spacing.m),
            paddingVertical: mvs(theme.spacing.s),
            borderRadius: 20,
            borderWidth: 1,
            marginRight: ms(theme.spacing.s),
        },
        text: {
            fontWeight: '500',
            textTransform: 'capitalize',
        },
    });

    return (
        <Pressable
            onPress={onPress}
            style={[
                styles.container,
                {
                    backgroundColor: isActive
                        ? activeColor || theme.colors.primary[500]
                        : inactiveColor || theme.colors.background,
                    borderColor: isActive
                        ? activeColor || theme.colors.primary[500]
                        : theme.colors.borderLight,
                },
                customStyle,
            ]}
        >
            <Text
                style={[
                    styles.text,
                    {
                        color: isActive ? theme.colors.white : theme.colors.text,
                        fontSize: ms(textSize),
                    }
                ]}
            >
                {label}
            </Text>
        </Pressable>
    );
};
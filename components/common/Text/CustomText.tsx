import React from 'react';
import { Text, TextStyle } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms } from 'react-native-size-matters';

type TextVariant =
    | 'heading1' | 'heading2' | 'heading3'
    | 'body1' | 'body2'
    | 'labelLarge' | 'labelMedium' | 'labelSmall'
    | 'caption';

interface CustomTextProps {
    variant?: TextVariant;
    // style?: TextStyle | TextStyle[];
    style?: TextStyle | (TextStyle | false | null | undefined)[];
    children: React.ReactNode;
}

export const CustomText: React.FC<CustomTextProps> = ({
    variant = 'body1',
    style,
    children
}) => {
    const { theme } = useTheme();

    const variantStyles: Record<TextVariant, TextStyle> = {
        heading1: {
            fontSize: ms(28),
            fontWeight: 'bold',
            lineHeight: ms(36),
        },
        heading2: {
            fontSize: ms(24),
            fontWeight: '600',
            lineHeight: ms(32),
        },
        heading3: {
            fontSize: ms(20),
            fontWeight: '600',
            lineHeight: ms(28),
        },
        body1: {
            fontSize: ms(14),
            lineHeight: ms(20),
        },
        body2: {
            fontSize: ms(12),
            lineHeight: ms(20),
        },
        labelLarge: {
            fontSize: ms(14),
            lineHeight: ms(20),
            fontWeight: '500',
        },
        labelMedium: {
            fontSize: ms(12),
            lineHeight: ms(16),
            fontWeight: '500',
        },
        labelSmall: {
            fontSize: ms(11),
            lineHeight: ms(16),
            fontWeight: '500',
        },
        caption: {
            fontSize: ms(12),
            lineHeight: ms(16),
        },
    };

    return (
        <Text style={[
            {
                color: theme.colors.text,
                ...variantStyles[variant]
            },
            style
        ]}>
            {children}
        </Text>
    );
};
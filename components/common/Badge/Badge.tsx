import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'error' | 'info';

interface BadgeProps {
    text: string;
    variant?: BadgeVariant;
    size?: 'sm' | 'md' | 'lg';
    outline?: boolean;
}

const Badge: React.FC<BadgeProps> = ({
    text,
    variant = 'primary',
    size = 'md',
    outline = false,
}) => {
    const { theme } = useTheme();

    const variantColors = {
        primary: theme.colors.primary,
        success: theme.colors.success,
        warning: theme.colors.warning,
        error: theme.colors.error,
        info: theme.colors.info,
    };

    const sizeStyles = {
        sm: {
            fontSize: ms(10),
        },
        md: {
            fontSize: ms(12),
        },
        lg: {
            fontSize: ms(14),
        },
    };

    const styles = StyleSheet.create({
        container: {
            borderRadius: ms(4),
            backgroundColor: outline ? 'transparent' : variantColors[variant][100],
            borderWidth: outline ? 1 : 0,
            borderColor: variantColors[variant][500],
            alignSelf: 'flex-start',
            paddingHorizontal: ms(theme.spacing.s),
            paddingVertical: mvs(theme.spacing.xs),
        },
        text: {
            color: variantColors[variant][700],
            fontWeight: '700',
        },
    });

    return (
        <View style={[styles.container]}>
            <Text style={[styles.text, { fontSize: sizeStyles[size].fontSize }]}>
                {text}
            </Text>
        </View>
    );
};

export default React.memo(Badge);
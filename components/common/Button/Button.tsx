// components/Button.tsx
import React from 'react';
import { Pressable, Text, ActivityIndicator, View, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { resolveThemeColor } from '../../../theme/utils';
import { ms, mvs } from 'react-native-size-matters';

type ButtonVariant = 'primary' | 'secondary' | 'text' | 'outlined' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children: React.ReactNode;
    onPress?: () => void;
    disabled?: boolean;
    loading?: boolean;
    loadingText?: string;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    style?: ViewStyle;
    textStyle?: TextStyle;
    pressedStyle?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    children,
    onPress,
    disabled = false,
    loading = false,
    loadingText,
    icon,
    iconPosition = 'left',
    style,
    textStyle,
    pressedStyle
}) => {
    const { theme } = useTheme();
    const buttonConfig = theme.components.button;

    const variantConfig = buttonConfig.variants[variant];

    // Resolve all color values
    const resolvedViewStyle = {
        ...variantConfig.viewStyle,
        backgroundColor: resolveThemeColor(theme, variantConfig.viewStyle.backgroundColor),
        borderColor: resolveThemeColor(theme, variantConfig.viewStyle.borderColor),
    } as ViewStyle;

    const resolvedTextStyle = {
        ...variantConfig.textStyle,
        color: resolveThemeColor(theme, variantConfig.textStyle.color),
    } as TextStyle;

    // Base button styles
    const baseStyles: ViewStyle = {
        borderRadius: ms(theme.roundness),
        minHeight: mvs(buttonConfig.minHeight),
        paddingHorizontal: ms(buttonConfig.paddingHorizontal),
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        opacity: disabled ? buttonConfig.disabled.opacity : 1,
        ...variantConfig.viewStyle,
    };

    // Size variations
    const sizeStyles: ViewStyle = {};
    if (size === 'sm') {
        sizeStyles.minHeight = mvs(40);
        sizeStyles.paddingHorizontal = ms(theme.spacing.s);
    } else if (size === 'lg') {
        sizeStyles.minHeight = mvs(50);
        sizeStyles.paddingHorizontal = ms(theme.spacing.xl);
    }

    // Combined styles
    const buttonStyles: ViewStyle = {
        ...baseStyles,
        ...resolvedViewStyle,
        ...sizeStyles,
        ...style,
    };

    // Text styles
    const combinedTextStyles: TextStyle = {
        ...resolvedTextStyle,
        ...textStyle,
    };

    // Icon color
    const iconColor = resolvedTextStyle.color;

    // Determine what to render based on loading state
    const renderContent = () => {
        if (loading) {
            return (
                <>
                    <ActivityIndicator
                        size="small"
                        color={iconColor}
                        style={{ marginRight: loadingText ? ms(buttonConfig.loading.marginRight) : 0 }}
                    />
                    {loadingText && <Text style={combinedTextStyles}>{loadingText}</Text>}
                </>
            );
        }

        return (
            <>
                {iconPosition === 'left' && icon && (
                    <View style={{ marginRight: ms(buttonConfig.icon.marginRight) }}>
                        {React.cloneElement(icon as React.ReactElement, {
                            color: iconColor,
                            size: theme.icons[buttonConfig.icon.size],
                        })}
                    </View>
                )}

                <Text style={combinedTextStyles}>{children}</Text>

                {iconPosition === 'right' && icon && (
                    <View style={{ marginLeft: ms(buttonConfig.icon.marginRight) }}>
                        {React.cloneElement(icon as React.ReactElement, {
                            color: iconColor,
                            size: theme.icons[buttonConfig.icon.size],
                        })}
                    </View>
                )}
            </>
        );
    };

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            style={({ pressed }) => [
                buttonStyles,
                pressed && { opacity: 0.8, backgroundColor: theme.colors.primary[100] },  // your default pressed style
                pressed && pressedStyle,
            ]}
        >
            {renderContent()}
        </Pressable>
    );
};
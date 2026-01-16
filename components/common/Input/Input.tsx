// components/Input.tsx
import React, { forwardRef } from 'react';
import {
  TextInput,
  TextInputProps,
  View,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { resolveThemeColor } from '../../../theme/utils';

type InputVariant = 'default' | 'filled' | 'outlined';

interface InputProps extends Omit<TextInputProps, 'style'> {
  variant?: InputVariant;
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftAddon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      variant = 'default',
      label,
      error,
      leftIcon,
      rightIcon,
      leftAddon,
      containerStyle,
      inputStyle,
      placeholder,
      ...props
    },
    ref,
  ) => {
    const { theme } = useTheme();
    const inputConfig = theme.components.input;

    // Get variant styles with resolved colors
    const variantStyles = {
      ...inputConfig.variants[variant],
      borderColor: resolveThemeColor(
        theme,
        inputConfig.variants[variant].borderColor,
      ),
      backgroundColor: resolveThemeColor(
        theme,
        inputConfig.variants[variant].backgroundColor,
      ),
    };

    // Container styles with responsive sizing
    const baseContainerStyle: ViewStyle = {
      borderWidth: variantStyles.borderWidth ?? ms(inputConfig.borderWidth),
      borderColor: error
        ? resolveThemeColor(theme, 'error.500')
        : variantStyles.borderColor,
      borderRadius: ms(inputConfig.borderRadius),
      backgroundColor: variantStyles.backgroundColor,
      height: mvs(inputConfig.height),
      paddingHorizontal: ms(inputConfig.paddingHorizontal),
      flexDirection: 'row',
      alignItems: 'center',
    };

    // Merge styles with containerStyle having higher priority
    const inputContainerStyle: ViewStyle = {
      ...baseContainerStyle,
      ...containerStyle,
    };

    // Text input styles with responsive sizing
    const baseTextStyle: TextStyle = {
      ...inputConfig.textStyle,
      flex: 1,
      paddingVertical: mvs(inputConfig.paddingVertical),
      color: resolveThemeColor(theme, 'text'),
      fontSize: ms(14),
    };

    // Merge styles with inputStyle having higher priority
    const textInputStyle: TextStyle = {
      ...baseTextStyle,
      ...inputStyle,
    };

    const placeholderColor = resolveThemeColor(theme, 'textTertiary') || '#999';

    return (
      <View style={{ marginBottom: mvs(theme.spacing.m) }}>
        {label && (
          <Text
            style={{
              color: resolveThemeColor(theme, 'textSecondary'),
              marginBottom: mvs(theme.spacing.xs),
              fontSize: ms(14),
            }}
          >
            {label}
          </Text>
        )}

        <View style={inputContainerStyle}>
          {leftIcon && (
            <View style={{ marginRight: ms(theme.spacing.s) }}>
              {React.cloneElement(leftIcon as React.ReactElement, {
                color: resolveThemeColor(theme, 'textTertiary'),
                size: ms(theme.icons.medium),
              })}
            </View>
          )}
          {leftAddon && (
            <View style={{ marginRight: ms(theme.spacing.s) }}>
              {leftAddon}
            </View>
          )}

          <TextInput
            ref={ref}
            style={textInputStyle}
            placeholder={placeholder}
            placeholderTextColor={placeholderColor}
            {...props}
          />

          {rightIcon && (
            <View style={{ marginLeft: ms(theme.spacing.s) }}>
              {React.cloneElement(rightIcon as React.ReactElement, {
                color: resolveThemeColor(theme, 'textTertiary'),
                size: ms(theme.icons.medium),
              })}
            </View>
          )}
        </View>

        {error && (
          <Text
            style={{
              color: resolveThemeColor(theme, 'error.500'),
              marginTop: mvs(theme.spacing.xs),
              fontSize: ms(12),
            }}
          >
            {error}
          </Text>
        )}
      </View>
    );
  },
);

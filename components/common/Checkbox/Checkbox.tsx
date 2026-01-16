import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import TickIcon from '../../../assets/icons/TickIcon';

interface CheckboxProps {
    value: boolean;
    onValueChange: (value: boolean) => void;
    color?: string;
    size?: number;
    style?: ViewStyle;
    disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
    value,
    onValueChange,
    color,
    size = 20,
    style,
    disabled = false,
}) => {
    const { theme } = useTheme();
    const checkboxColor = color || theme.colors.primary[500];

    return (
        <TouchableOpacity
            onPress={() => !disabled && onValueChange(!value)}
            activeOpacity={0.7}
            style={style}
            disabled={disabled}
        >
            <View style={{
                width: size,
                height: size,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: value ? checkboxColor : disabled ? theme.colors.disabled : theme.colors.textTertiary,
                backgroundColor: value ? checkboxColor : disabled ? theme.colors.gray[200] : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: disabled ? 0.6 : 1,
            }}>
                {value && (
                    <TickIcon size={size - 8} color={theme.colors.white} />
                )}
            </View>
        </TouchableOpacity>
    );
};
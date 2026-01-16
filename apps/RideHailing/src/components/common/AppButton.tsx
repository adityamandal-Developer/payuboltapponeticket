import React from 'react';
import {
    Pressable,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    GestureResponderEvent,
    View,
    ActivityIndicator,
} from 'react-native';

type ButtonVariant = 'primary' | 'outline' | 'cancel';

interface AppButtonProps {
    title: string;
    onPress?: (event: GestureResponderEvent) => void;
    variant?: ButtonVariant;
    disabled?: boolean;
    loading?: boolean;
    loadingText?: string;
    style?: ViewStyle;
    textStyle?: TextStyle;
    padding?: number;
    borderRadius?: number;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    gap?: number;
}

const AppButton: React.FC<AppButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    disabled = false,
    loading = false,
    loadingText,
    style,
    textStyle,
    padding = 12,
    borderRadius = 8,
    icon,
    iconPosition = 'left',
    gap = 8,
    ...props
}) => {
    // Determine colors based on variant
    const getColors = () => {
        let backgroundColor = 'transparent';
        let borderColor = 'transparent';
        let textColor = '#111827';

        if (disabled) {
            // backgroundColor = '#00adefb3';
            // borderColor = '#00adefb3';
            // textColor = '#fff';
            backgroundColor = '#E8E8E8';
            borderColor = '#E8E8E8';
            textColor = '#7C7C7C';
        } else if (loading) {
            // Style for loading state
            backgroundColor = variant === 'primary' ? '#00ADEF' : 'transparent';
            borderColor = '#00ADEF';
            textColor = variant === 'primary' ? '#fff' : '#00ADEF';
        } else {
            switch (variant) {
                case 'primary':
                    backgroundColor = '#00ADEF';
                    borderColor = '#00ADEF';
                    textColor = '#fff';
                    break;
                case 'outline':
                    backgroundColor = 'transparent';
                    borderColor = '#00ADEF';
                    textColor = '#00ADEF';
                    break;
                case 'cancel':
                    backgroundColor = 'transparent';
                    borderColor = '#EF4444';
                    textColor = '#EF4444';
                    break;
            }
        }

        return { backgroundColor, borderColor, textColor };
    };

    const { backgroundColor, borderColor, textColor } = getColors();

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled || loading}
            style={({ pressed }) => [
                styles.button,
                {
                    backgroundColor: pressed
                        ? variant === 'primary'
                            ? '#0091c8'
                            : variant === 'outline'
                                ? 'rgba(0, 173, 239, 0.1)'
                                : 'rgba(239, 68, 68, 0.1)'
                        : backgroundColor,
                    borderColor,
                    borderRadius,
                    padding,
                    opacity: disabled || loading ? 0.7 : 1,
                },
                style,
            ]}
            {...props}
        >
            <View
                style={[
                    styles.contentRow,
                    { flexDirection: iconPosition === 'left' ? 'row' : 'row-reverse', gap },
                ]}
            >
                {loading ? (
                    <>
                        <ActivityIndicator
                            color={variant === 'primary' ? '#fff' : '#00ADEF'}
                            style={{ marginRight: loadingText ? 6 : 0 }}
                        />
                        {loadingText && (
                            <Text style={[styles.text, { color: textColor }, textStyle]}>
                                {loadingText}
                            </Text>
                        )}
                    </>
                ) : (
                    <>
                        {icon && <View style={styles.iconContainer}>{icon}</View>}
                        <Text style={[styles.text, { color: textColor }, textStyle]}>
                            {title}
                        </Text>
                    </>
                )}
            </View>
        </Pressable>
    );
};

export default AppButton;

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        height: 56,
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});

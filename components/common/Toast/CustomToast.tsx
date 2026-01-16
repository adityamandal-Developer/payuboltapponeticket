import React from 'react';
import { View, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import InfoIcon from '../../../assets/icons/InfoIcon';
import ErrorIcon from '../../../assets/icons/ErrorIcon';
import SuccessIcon from '../../../assets/icons/SuccessIcon';
import { CustomText } from '../Text/CustomText';

export const CustomToast = () => {
    const { theme } = useTheme();

    const getToastStyle = (type: 'success' | 'error' | 'info') => {
        switch (type) {
            case 'success':
                return {
                    icon: <SuccessIcon size={ms(20)} color={theme.colors.success[700]} />,
                    bg: theme.colors.success[50],
                    iconBg: theme.colors.success[100],
                    textColor: theme.colors.success[900],
                };
            case 'error':
                return {
                    icon: <ErrorIcon size={ms(20)} color={theme.colors.error[700]} />,
                    bg: theme.colors.error[50],
                    iconBg: theme.colors.error[100],
                    textColor: theme.colors.error[900],
                };
            case 'info':
                return {
                    icon: <InfoIcon size={ms(20)} color={theme.colors.warning[700]} />,
                    bg: theme.colors.warning[50],
                    iconBg: theme.colors.warning[100],
                    textColor: theme.colors.warning[900],
                };
        }
    };

    const renderToast = (type: 'success' | 'error' | 'info') => (props: any) => {
        const { icon, bg, iconBg, textColor } = getToastStyle(type);

        return (
            <View
                style={[
                    styles.toastContainer,
                    {
                        backgroundColor: bg,
                        shadowColor: theme.colors.shadow,
                    }
                ]}
            >
                <View style={styles.content}>
                    <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
                        {icon}
                    </View>
                    <View style={styles.textContainer}>
                        <CustomText variant="labelMedium" style={[styles.title, { color: textColor }]}>
                            {props.text1}
                        </CustomText>
                        {props.text2 && (
                            <CustomText variant="body2" style={[styles.description, { color: textColor }]}>
                                {props.text2}
                            </CustomText>
                        )}
                    </View>
                </View>
            </View>
        );
    };

    const toastConfig = {
        success: renderToast('success'),
        error: renderToast('error'),
        info: renderToast('info'),
    };

    return <Toast config={toastConfig} position="top" visibilityTime={3500} autoHide />;
};

const styles = StyleSheet.create({
    toastContainer: {
        paddingHorizontal: ms(16),
        paddingVertical: mvs(12),
        borderRadius: ms(16),
        width: '90%',
        alignSelf: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: ms(12),
    },
    iconContainer: {
        borderRadius: ms(100),
        padding: ms(8),
    },
    textContainer: {
        flex: 1,
    },
    title: {
        flexShrink: 1,
    },
    description: {
        flexShrink: 1,
        opacity: 0.9,
    },
});

export default CustomToast;
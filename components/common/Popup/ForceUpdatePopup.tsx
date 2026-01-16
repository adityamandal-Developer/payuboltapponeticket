import React from 'react';
import { Modal, View, StyleSheet, Linking, Platform } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { Button } from '../Button/Button';
import { CustomText } from '../Text/CustomText';
import LottieView from 'lottie-react-native';

interface ForceUpdatePopupProps {
    visible: boolean;
    latestVersion: string;
    currentVersion: string;
}

const ForceUpdatePopup: React.FC<ForceUpdatePopupProps> = ({
    visible
}) => {
    const { theme } = useTheme();

    const handleUpdate = () => {
        const url = Platform.select({
            android: 'https://oneticket-prod-dashboard.sequelstring.com/dynamic-url/redirect',
            ios: 'https://oneticket-prod-dashboard.sequelstring.com/dynamic-url/redirect',
        });
        if (url) Linking.openURL(url);
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => { }}
        >
            <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
                <View style={[styles.container, { backgroundColor: theme.colors.background, shadowColor: theme.colors.shadow }]}>
                    <View style={styles.animationContainer}>
                        <LottieView
                            source={require('../../../assets/images/update.json')}
                            autoPlay
                            loop
                            style={styles.animation}
                        />
                    </View>

                    <CustomText variant="heading2" style={styles.title}>
                        Time to Update!
                    </CustomText>

                    <CustomText variant="body1" style={[styles.description, { color: theme.colors.textSecondary }]}>
                        Please update to the latest version to enjoy new features and improvements.
                    </CustomText>

                    <Button
                        onPress={handleUpdate}
                        variant="primary"
                        style={styles.button}
                    >
                        Update Now
                    </Button>

                    <CustomText variant="caption" style={[styles.footerText, { color: theme.colors.textTertiary }]}>
                        This update is required to continue using the app
                    </CustomText>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: ms(24),
    },
    container: {
        width: '100%',
        maxWidth: ms(400),
        borderRadius: ms(12),
        padding: ms(24),
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
    },
    animationContainer: {
        alignItems: 'center',
        marginBottom: mvs(24),
    },
    animation: {
        width: ms(100),
        height: ms(100),
    },
    title: {
        textAlign: 'center',
        marginBottom: mvs(8),
    },
    description: {
        textAlign: 'center',
        lineHeight: mvs(22),
        marginBottom: mvs(16),
    },
    button: {
        marginTop: mvs(20),
        marginBottom: mvs(12),
    },
    footerText: {
        textAlign: 'center',
        marginTop: mvs(8),
    },
});

export default ForceUpdatePopup;
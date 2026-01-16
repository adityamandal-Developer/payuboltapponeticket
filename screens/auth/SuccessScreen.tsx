import React, { useEffect } from 'react';
import { View } from 'react-native';
import LottieView from 'lottie-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ms, mvs } from 'react-native-size-matters';
import { AuthScreens, AuthStackNavigationProp, AuthStackRouteProp } from '../../navigation/AuthStack';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../../components/common/Text/CustomText';
import { Button } from '../../components/common/Button/Button';

const SuccessScreen = () => {
    const { theme } = useTheme();
    const { reset } = useNavigation<AuthStackNavigationProp>();
    const { params: {
        title,
        message,
        buttonText,
        showButton = false,
        isSuccess,
        navigateTo = true
    } } = useRoute<AuthStackRouteProp<AuthScreens.Success>>();

    useEffect(() => {
        if (!showButton) {
            const timer = setTimeout(() => {
                if (navigateTo) {
                    reset({
                        index: 0, routes: [{ name: AuthScreens.TransportationSelectionScreen }]
                    });
                }
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [navigateTo, showButton, reset]);

    return (
        <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.colors.background
        }}>
            <View style={{
                alignItems: 'center',
                marginTop: mvs(-20)
            }}>
                <View style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: mvs(16)
                }}>
                    <LottieView
                        source={isSuccess ?
                            require('../../assets/images/completed.json') :
                            require('../../assets/images/failed.json')}
                        autoPlay
                        loop={false}
                        style={{
                            width: ms(150),
                            height: mvs(150)
                        }}
                    />
                </View>

                <CustomText variant="heading1" style={{
                    textAlign: 'center',
                    marginBottom: mvs(8)
                }}>
                    {title}
                </CustomText>

                <CustomText variant="body2" style={{
                    color: theme.colors.textSecondary,
                    textAlign: 'center'
                }}>
                    {message}
                </CustomText>

                {showButton && (
                    <Button
                        variant="primary"
                        size="lg"
                        onPress={() => navigateTo && reset({
                            index: 0, routes: [{ name: AuthScreens.MetroStack }]
                        })}
                        style={{
                            marginTop: mvs(24),
                            width: '80%'
                        }}
                    >
                        {buttonText}
                    </Button>
                )}
            </View>
        </View>
    );
};

export default SuccessScreen;
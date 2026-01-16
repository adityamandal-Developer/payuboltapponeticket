import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useMutateLoginOtpSend } from '../../services/apis/auth/hooks';
import { UnAuthScreens, UnAuthStackNavigationProp } from '../../navigation/UnAuthStack';
import PhoneIcon from '../../assets/icons/PhoneIcon';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../../components/common/Text/CustomText';
import { Input } from '../../components/common/Input/Input';
import { Button } from '../../components/common/Button/Button';
import { ms, mvs } from 'react-native-size-matters';
import PoweredBy from '../../components/common/PoweredBy/PoweredBy';

export default function LogInScreen() {
    const { theme } = useTheme();
    const { navigate } = useNavigation<UnAuthStackNavigationProp>();
    const [mobile, setMobile] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const { mutateAsync: loginOtpSend, isPending: isLoading } = useMutateLoginOtpSend(data => {
        if (data.status === 'success') {
            navigate(UnAuthScreens.OTP, {
                prevScreen: UnAuthScreens.LogIn,
                moNumber: parseFloat(mobile) || 0
            });
        }
    });

    useEffect(() => {
        setMobile('');
        setErrorMessage('');
    }, []);

    const handleLogIn = () => {
        if (mobile.length === 10 && /^\d+$/.test(mobile)) {
            setErrorMessage('');
            loginOtpSend({ moNumber: parseInt(mobile) });
        } else {
            setErrorMessage('Please enter a valid 10-digit mobile number');
        }
    };

    return (
        <>
            <ScrollView
                contentContainerStyle={{
                    flexGrow: 1,
                    backgroundColor: theme.colors.background,
                    padding: ms(theme.spacing.l),
                    justifyContent: 'center',
                }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                    <View>

                        {/* Welcome Section */}
                        <View style={{ alignItems: 'center', marginBottom: mvs(theme.spacing.xl) }}>
                            <CustomText variant="heading1" style={{ color: theme.colors.primary[500] }}>
                                Welcome Back
                            </CustomText>
                            <CustomText variant="body2" style={{ color: theme.colors.textSecondary }}>
                                Login to continue to your account
                            </CustomText>
                        </View>

                        {/* Input Section */}
                        <View style={{ width: '100%', maxWidth: ms(350) }}>
                            <Input
                                variant="outlined"
                                placeholder="Enter mobile number"
                                keyboardType="phone-pad"
                                maxLength={10}
                                value={mobile}
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                                onChangeText={(text) => {
                                    const numericText = text.replace(/[^0-9]/g, '');
                                    setMobile(numericText);
                                    if (numericText.length === 10) setErrorMessage('');
                                }}
                                leftIcon={<PhoneIcon size={ms(24)} color={isFocused ? theme.colors.primary[500] : theme.colors.textTertiary} />}
                                leftAddon={
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        borderRightWidth: 1,
                                        borderRightColor: theme.colors.border,
                                        paddingRight: ms(theme.spacing.s),
                                        marginRight: ms(theme.spacing.s),
                                    }}>
                                        <CustomText>+91</CustomText>
                                    </View>
                                }
                                inputStyle={{ letterSpacing: 2 }}
                            />

                            {errorMessage && (
                                <CustomText
                                    variant="caption"
                                    style={{
                                        color: theme.colors.error[500],
                                        marginBottom: mvs(theme.spacing.s)
                                    }}
                                >
                                    {errorMessage}
                                </CustomText>
                            )}

                            <Button
                                variant="primary"
                                size="lg"
                                onPress={handleLogIn}
                                loading={isLoading}
                                disabled={isLoading}
                                style={{ marginTop: mvs(theme.spacing.s) }}
                            >
                                Log In
                            </Button>
                        </View>

                        {/* Sign Up Section */}
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            // marginTop: theme.spacing.xl
                        }}>
                            <CustomText variant="body2" style={{ color: theme.colors.textSecondary }}>
                                Don't have an account?
                            </CustomText>
                            <Button
                                variant="text"
                                onPress={() => navigate(UnAuthScreens.SignUp)}
                                style={{ paddingHorizontal: ms(theme.spacing.s) }}
                            >
                                <CustomText variant="body2" style={{
                                    color: theme.colors.primary[500],
                                    fontWeight: 'bold'
                                }}>
                                    Sign Up
                                </CustomText>
                            </Button>
                        </View>
                    </View>

                    {/* Footer Section */}
                    <PoweredBy />
                </View>
            </ScrollView>
        </>
    );
}
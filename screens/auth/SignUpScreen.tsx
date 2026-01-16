import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useMutateSignUpOtpSend } from '../../services/apis/auth/hooks';
import { UnAuthScreens, UnAuthStackNavigationProp } from '../../navigation/UnAuthStack';
import PhoneIcon from '../../assets/icons/PhoneIcon';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../../components/common/Text/CustomText';
import { Input } from '../../components/common/Input/Input';
import { Button } from '../../components/common/Button/Button';
import { Checkbox } from '../../components/common/Checkbox/Checkbox'; // You'll need to create this
import PoweredBy from '../../components/common/PoweredBy/PoweredBy';

export default function SignUpScreen() {
    const { theme } = useTheme();
    const { navigate } = useNavigation<UnAuthStackNavigationProp>();
    const [mobile, setMobile] = useState('');
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [errorMessage, setErrorMessage] = useState<{ mobile?: string; terms?: string }>({});
    const [isFocused, setIsFocused] = useState(false);
    const [touched, setTouched] = useState({ mobile: false });

    const { mutateAsync: signUpOtpSend, isPending: isLoading } = useMutateSignUpOtpSend(data => {
        if (data.status === 'success') {
            navigate(UnAuthScreens.OTP, {
                prevScreen: UnAuthScreens.SignUp,
                moNumber: parseFloat(mobile) || 0
            });
        }
    });

    const validateForm = () => {
        let errors: { mobile?: string; terms?: string } = {};
        if (mobile.trim().length !== 10 || !/^\d+$/.test(mobile)) {
            errors.mobile = 'Please enter a valid 10-digit phone number';
        }
        if (!acceptedTerms) {
            errors.terms = 'You must accept the terms and conditions';
        }
        setErrorMessage(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSignUp = () => {
        setTouched({ mobile: true });
        if (validateForm()) {
            signUpOtpSend({ moNumber: parseInt(mobile) });
        }
    };

    return (
        <ScrollView
            contentContainerStyle={{
                flexGrow: 1,
                backgroundColor: theme.colors.background,
                padding: theme.spacing.l,
                justifyContent: 'center',
            }}
            keyboardShouldPersistTaps="handled"
        >
            <View style={{ flex: 1, justifyContent: 'space-between' }}>
                <View>
                    {/* Title Section */}
                    <View style={{ alignItems: 'center', marginBottom: theme.spacing.xl }}>
                        <CustomText variant="heading1" style={{ color: theme.colors.primary[500] }}>
                            Create Account
                        </CustomText>
                        <CustomText variant="body2" style={{ color: theme.colors.textSecondary }}>
                            Get started with your account
                        </CustomText>
                    </View>

                    {/* Input Section */}
                    <View style={{ width: '100%', maxWidth: 350 }}>
                        <Input
                            variant="outlined"
                            placeholder="Enter mobile number"
                            keyboardType="phone-pad"
                            maxLength={10}
                            value={mobile}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => {
                                setIsFocused(false);
                                setTouched(prev => ({ ...prev, mobile: true }));
                                validateForm();
                            }}
                            onChangeText={(text) => {
                                const numericText = text.replace(/[^0-9]/g, '');
                                setMobile(numericText);
                            }}
                            leftIcon={<PhoneIcon size={24} color={isFocused ? theme.colors.primary[500] : theme.colors.textTertiary} />}
                            leftAddon={
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderRightWidth: 1,
                                    borderRightColor: theme.colors.border,
                                    paddingRight: theme.spacing.s,
                                    marginRight: theme.spacing.s,
                                }}>
                                    <CustomText>+91</CustomText>
                                </View>
                            }
                            inputStyle={{ letterSpacing: 2 }}
                        />
                        {touched.mobile && errorMessage.mobile && (
                            <CustomText variant="caption" style={{ color: theme.colors.error[500], marginTop: theme.spacing.xs }}>
                                {errorMessage.mobile}
                            </CustomText>
                        )}
                    </View>

                    <TouchableOpacity
                    style={{ alignItems: "center", marginBottom: theme.spacing.m }}
                        onPress={() => Linking.openURL("https://www.sequelstring.com/termsofservice")}>
                        <CustomText variant="body2" style={{ color: theme.colors.primary[500], fontWeight: 'bold' }}>
                            Terms of Service
                        </CustomText>
                    </TouchableOpacity>

                    {/* Terms Checkbox */}
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        width: '100%',
                        maxWidth: 350,
                        // marginTop: theme.spacing.m
                    }}>
                        <Checkbox
                            value={acceptedTerms}
                            onValueChange={setAcceptedTerms}
                            color={theme.colors.primary[500]}
                        />
                        <CustomText variant="caption" style={{ marginLeft: theme.spacing.s, flex: 1 }}>
                            By signing up, you agree to the Terms of Service and Privacy Policy.
                        </CustomText>
                    </View>
                    {errorMessage.terms && (
                        <CustomText variant="caption" style={{ color: theme.colors.error[500], marginTop: theme.spacing.xs }}>
                            {errorMessage.terms}
                        </CustomText>
                    )}

                    {/* Sign Up Button */}
                    <Button
                        variant="primary"
                        size="lg"
                        onPress={handleSignUp}
                        loading={isLoading}
                        disabled={isLoading}
                        style={{ marginTop: theme.spacing.l, width: '100%', maxWidth: 350 }}
                    >
                        Sign Up
                    </Button>

                    {/* Login Prompt */}
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        // marginTop: theme.spacing.xl
                    }}>
                        <CustomText variant="body2" style={{ color: theme.colors.textSecondary }}>
                            Already have an account?
                        </CustomText>
                        <Button
                            variant="text"
                            onPress={() => navigate(UnAuthScreens.LogIn)}
                            style={{ paddingHorizontal: theme.spacing.s }}
                        >
                            <CustomText variant="body2" style={{ color: theme.colors.primary[500], fontWeight: 'bold' }}>
                                Login
                            </CustomText>
                        </Button>
                    </View>
                </View>

                {/* Footer Section */}
                <PoweredBy />
            </View>
        </ScrollView>
    );
}
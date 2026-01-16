import React, { useState, useRef, useEffect } from 'react';
import { View, Keyboard, TextInput, KeyboardAvoidingView, Platform, TextInputKeyPressEvent } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ms, mvs } from 'react-native-size-matters';
import {
  useMutateLoginOtpSend,
  useMutateLoginUser,
  useMutateRegisterUser,
  useMutateSignUpOtpSend
} from '../../services/apis/auth/hooks';
import { UnAuthScreens, UnAuthStackRouteProp } from '../../navigation/UnAuthStack';
import { BaseScreens, BaseStackNavigationProp } from '../../navigation/BaseStack';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../../components/common/Text/CustomText';
import { Button } from '../../components/common/Button/Button';
import { Input } from '../../components/common/Input/Input';
import RNOtpVerify from 'react-native-otp-verify';

export default function OTPScreen() {
  const { theme } = useTheme();
  const { reset } = useNavigation<BaseStackNavigationProp>();
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const hiddenInputRef = useRef<TextInput | null>(null);
  const {
    params: { prevScreen, moNumber }
  } = useRoute<UnAuthStackRouteProp<UnAuthScreens.OTP>>();

  const [countdown, setCountdown] = useState<number | null>(null);

  const { mutateAsync: signUpOtp } = useMutateSignUpOtpSend(() => { });
  const { mutateAsync: loginOtp } = useMutateLoginOtpSend(() => { });

  const { mutateAsync: registerUser, isPending: registerUserLoading } = useMutateRegisterUser((data) => {
    if (data.status === 'success') {
      reset({ index: 0, routes: [{ name: BaseScreens.AuthStack }] });
    }
  });

  const { mutateAsync: loginUser, isPending: loginUserLoading } = useMutateLoginUser((data) => {
    if (data.status === 'success') {
      reset({ index: 0, routes: [{ name: BaseScreens.AuthStack }] });
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (Platform.OS === 'ios') {
        hiddenInputRef.current?.focus();
      } else {
        inputRefs.current[0]?.focus();
      }
    }, 200);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    let timer = null;
    if (countdown !== null && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => (prev ? prev - 1 : null));
      }, 1000);
    } else if (countdown === 0) {
      setCountdown(null);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [countdown]);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value.length === 1 && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: TextInputKeyPressEvent, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (otp[index] === '' && index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
      } else {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleVerify = (otpNew?: string[]) => {
    const otpCode = otpNew?.join?.('') || otp.join('');
    if (otpCode.length === 6) {
      setErrorMessage('');
      if (prevScreen === UnAuthScreens.SignUp) {
        registerUser({ moNumber, otp: parseInt(otpCode) });
      } else {
        loginUser({ moNumber, otp: parseInt(otpCode) });
      }
    } else {
      setErrorMessage('Please enter a valid 6-digit OTP.');
    }
  };

  const handleResendOtp = () => {
    setCountdown(30);
    if (prevScreen === UnAuthScreens.SignUp) {
      signUpOtp({ moNumber });
    } else {
      loginOtp({ moNumber });
    }
  };

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    RNOtpVerify.getOtp()
      .then(() => {
        RNOtpVerify.addListener(message => {
          const match = message.match(/\d{4,8}/);
          if (match) {
            setOtp(match[0].split('').slice(0, 6));
            handleVerify(match[0].split('').slice(0, 6));
          }
          RNOtpVerify.removeListener();
        });
      })
      .catch(error => {
        console.log('OTP Verify error:', error);
      });

    return () => {
      try {
        RNOtpVerify.removeListener();
      } catch {}
    };
  }, []);

  const handleIOSHiddenChange = async(code: string) => {
    const cleaned = code.replace(/\D/g, '').slice(0, 6);
    const digits = cleaned.split('');
    const padded = [...digits, '', '', '', '', ''].slice(0, 6);
    setOtp(padded);

    if (digits.length > 0) {
      const lastIndex = Math.min(digits.length, 6 - 1);
      inputRefs.current[lastIndex]?.focus();
    }
    if (digits.length === 6) {
      handleVerify(padded);
      Keyboard.dismiss();
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // Adjust this based on your header height
    >
      <View style={{
        flex: 1,
        padding: ms(20),
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <CustomText variant="heading2" style={{
          marginBottom: mvs(8),
          color: theme.colors.primary[500]
        }}>
          Mobile number verification
        </CustomText>

        <CustomText variant="body2" style={{
          marginBottom: mvs(28),
          color: theme.colors.textSecondary
        }}>
          Enter your OTP code
        </CustomText>

        {Platform.OS === 'ios' && (
          <TextInput
            ref={hiddenInputRef}
            style={{
              position: 'absolute',
              opacity: 0,
              height: 0,
              width: 0,
            }}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
            value={otp.join('')}
            onChangeText={handleIOSHiddenChange}
          />
        )}

        <View style={{
          flexDirection: 'row',
          justifyContent: 'center',
        }}>
          {otp.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              variant="outlined"
              inputStyle={{
                textAlign: 'center',
                fontSize: ms(16),
                fontWeight: 'bold',
                width: ms(46),
                height: ms(46),
                padding: 0
              }}
              containerStyle={{
                marginHorizontal: ms(theme.spacing.xs),
                width: ms(46),
                height: ms(46),
              }}
            />
          ))}
        </View>

        {errorMessage && (
          <CustomText variant="caption" style={{
            color: theme.colors.error[500],
          }}>
            {errorMessage}
          </CustomText>
        )}

        <View style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <CustomText variant="body2" style={{ color: theme.colors.textSecondary }}>
            Didn't receive code?{' '}
          </CustomText>
          {countdown !== null ? (
            <CustomText variant="body2" style={{
              color: theme.colors.textTertiary,
              fontWeight: 'bold'
            }}>
              Resend in {countdown}s
            </CustomText>
          ) : (
            <Button
              variant="text"
              onPress={handleResendOtp}
              style={{ paddingHorizontal: 0 }}
            >
              <CustomText variant="body2" style={{
                color: theme.colors.primary[500],
                fontWeight: 'bold'
              }}>
                Send again
              </CustomText>
            </Button>
          )}
        </View>

        <Button
          variant="primary"
          size="lg"
          onPress={handleVerify}
          loading={registerUserLoading || loginUserLoading}
          disabled={registerUserLoading || loginUserLoading}
          style={{
            marginTop: mvs(20),
            width: '100%'
          }}
        >
          Verify
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}
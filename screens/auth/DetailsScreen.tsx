import React, { useState } from 'react';
import { View, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ms, mvs } from 'react-native-size-matters';
import { useMutateUpdateUser } from '../../services/apis/user/hooks';
import { AuthScreens, AuthStackNavigationProp } from '../../navigation/AuthStack';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../../components/common/Text/CustomText';
import { Input } from '../../components/common/Input/Input';
import { Button } from '../../components/common/Button/Button';

export default function DetailsScreen() {
    const { theme } = useTheme();
    const { navigate } = useNavigation<AuthStackNavigationProp>();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [nameError, setNameError] = useState('');

    const { mutateAsync: updateUser, isPending: updateUserLoading } = useMutateUpdateUser(data => {
        if (data.status === 'success') {
            navigate(AuthScreens.Success, {
                title: 'Congratulations',
                message: 'Your account is ready to use.',
                isSuccess: true,
                // navigateTo: AuthScreens.TransportationSelection,
            });
        } else {
            navigate(AuthScreens.Success, {
                title: 'Oops!',
                message: data.message || 'There was an error processing your details.',
                buttonText: 'Try Again',
                showButton: false,
                isSuccess: false,
                // navigateTo: AuthScreens.TransportationSelection,
            });
        }
    });

    const handleNext = () => {
        let isValid = true;
        setNameError('');

        if (name.trim() === '') {
            setNameError('Name is required.');
            isValid = false;
        }

        if (isValid) {
            updateUser({ name, email, gender: 'male' });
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
        }}>
            <CustomText variant="heading2" style={{
                textAlign: 'center',
                marginVertical: mvs(30),
            }}>
                Your Details
            </CustomText>

            {/* Name input */}
            <View style={{ marginBottom: mvs(16) }}>
                <CustomText variant="labelMedium" style={{
                    marginBottom: mvs(5),
                    color: theme.colors.text,
                }}>
                    Name
                </CustomText>
                <Input
                    variant="outlined"
                    placeholder="Name"
                    value={name}
                    onChangeText={setName}
                    error={nameError}
                    inputStyle={{
                        fontSize: ms(14),
                    }}
                />
            </View>

            {/* Email input */}
            <View style={{ marginBottom: mvs(20) }}>
                <CustomText variant="labelMedium" style={{
                    marginBottom: mvs(5),
                    color: theme.colors.text,
                }}>
                    Email (Optional)
                </CustomText>
                <Input
                    variant="outlined"
                    placeholder="Email (Optional)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    inputStyle={{
                        fontSize: ms(14),
                    }}
                />
            </View>

            {/* Next button */}
            <Button
                variant="primary"
                size="lg"
                onPress={handleNext}
                loading={updateUserLoading}
                disabled={updateUserLoading}
                style={{
                    marginTop: 'auto',
                }}
            >
                Next
            </Button>
        </View>
        </KeyboardAvoidingView>
    );
}
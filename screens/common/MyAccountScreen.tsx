import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { mvs, ms } from 'react-native-size-matters';
import { useFetchLoggedInUser, useMutatelogout } from '../../services/apis/auth/hooks';
import BackIcon from '../../assets/icons/BackIcon';
import Loader from '../../components/common/Loaders/Loader';
import { useMutateUpdateUser } from '../../services/apis/user/hooks';
import { MetroWithTabsStackNavigationProp } from '../../navigation/metro/MetroWithTabsStack';
import { useTheme } from '../../theme/ThemeProvider';
import { CustomText } from '../../components/common/Text/CustomText';
import { Button } from '../../components/common/Button/Button';
import { Input } from '../../components/common/Input/Input';
import Header from '../../components/common/Header/Header';

const MyAccountScreen = () => {
    const { theme } = useTheme();
    const { navigate, goBack } = useNavigation<MetroWithTabsStackNavigationProp>();
    const [name, setName] = useState<string | undefined>('');
    const [email, setEmail] = useState<string>('');
    const [originalUser, setOriginalUser] = useState<{ name?: string; email?: string; gender?: string }>({});
    const [nameError, setNameError] = useState<string>('');
    const [isEditing, setIsEditing] = useState<boolean>(false);

    const { data: loggedInUser, isLoading: loggedInUserLoading } = useFetchLoggedInUser();
    const { mutateAsync: updateUser, isPending: updateUserLoading } = useMutateUpdateUser(data => {
        if (data.status === 'success') {
            setIsEditing(false);
            // Show success message (you can implement a toast/alert component)
        } else {
            // Show error message
        }
    });

    useEffect(() => {
        if (loggedInUser && loggedInUser.status === 'success') {
            const user = loggedInUser.user;
            setName(user.name);
            setEmail(user?.username || '');
            setOriginalUser({ name: user.name, email: user?.username || '', gender: user.gender });
        }
    }, [loggedInUser]);

    const hasChanges = () => {
        return (
            name !== originalUser.name ||
            email !== originalUser.email
        );
    };

    const handleSave = () => {
        let isValid = true;
        setNameError('');

        if (!name || name.trim() === '') {
            setNameError('Name cannot be empty');
            isValid = false;
        }

        if (isValid) {
            setIsEditing(false);
            if (hasChanges()) {
                updateUser({ name, email, gender: 'male' });
            }
        }
    };

    const handleEditToggle = () => {
        setNameError('');
        if (isEditing) {
            setName(originalUser.name);
            setEmail(originalUser.email || '');
        }
        setIsEditing(!isEditing);
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // Adjust this based on your header height
        >

            <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
                <Header
                    showHomeButton={false}
                    title="Profile"
                />

                {loggedInUserLoading ? (
                    <Loader />
                ) : (
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1, padding: ms(20) }}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={{ flex: 1 }}>
                            {/* Profile Picture */}
                            <View style={{
                                alignItems: 'center',
                            }}>
                                <View style={{
                                    width: ms(100),
                                    height: ms(100),
                                    borderRadius: ms(50),
                                    backgroundColor: theme.colors.primary[500],
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>
                                    <CustomText variant="heading1" style={{
                                        color: theme.colors.white,
                                        paddingTop: ms(theme.spacing.s),
                                        fontSize: ms(36)
                                    }}>
                                        {loggedInUser?.user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                    </CustomText>
                                </View>
                            </View>

                            {/* Form Fields */}
                            <View style={{ marginTop: mvs(theme.spacing.xl) }}>
                                {/* Name */}
                                <View style={{ marginBottom: mvs(theme.spacing.m) }}>
                                    <CustomText variant="labelMedium" style={{
                                        marginBottom: mvs(theme.spacing.xs),
                                        color: theme.colors.textSecondary
                                    }}>
                                        Full Name
                                    </CustomText>
                                    <Input
                                        variant="outlined"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChangeText={(text) => {
                                            setName(text);
                                            if (text.trim() === '') {
                                                setNameError('Name cannot be empty');
                                            } else {
                                                setNameError('');
                                            }
                                        }}
                                        editable={isEditing}
                                        error={nameError}
                                        containerStyle={{ borderColor: isEditing ? theme.colors.primary[500] : theme.colors.border, backgroundColor: isEditing ? theme.colors.transparent : theme.colors.surfaceVariant }}
                                        inputStyle={{ fontSize: ms(14) }}
                                    />
                                </View>

                                {/* Phone Number (readonly) */}
                                <View style={{ marginBottom: mvs(theme.spacing.m) }}>
                                    <CustomText variant="labelMedium" style={{
                                        marginBottom: mvs(theme.spacing.xs),
                                        color: theme.colors.textSecondary
                                    }}>
                                        Phone Number
                                    </CustomText>
                                    <Input
                                        variant="outlined"
                                        placeholder="Phone number"
                                        value={String(loggedInUser?.user.moNumber)}
                                        editable={false}
                                        containerStyle={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceVariant }}
                                        inputStyle={{ fontSize: ms(14) }}
                                    />
                                </View>

                                {/* Email */}
                                <View style={{ marginBottom: mvs(theme.spacing.m) }}>
                                    <CustomText variant="labelMedium" style={{
                                        marginBottom: mvs(theme.spacing.xs),
                                        color: theme.colors.textSecondary
                                    }}>
                                        Email (Optional)
                                    </CustomText>
                                    <Input
                                        variant="outlined"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChangeText={setEmail}
                                        editable={isEditing}
                                        containerStyle={{ borderColor: isEditing ? theme.colors.primary[500] : theme.colors.border, backgroundColor: isEditing ? theme.colors.transparent : theme.colors.surfaceVariant }}
                                        inputStyle={{ fontSize: ms(14) }}
                                    />
                                </View>
                            </View>

                            {/* Action Buttons */}
                            <View style={{ marginTop: 'auto' }}>
                                {!isEditing ? (
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        onPress={handleEditToggle}
                                        style={{ height: mvs(50) }}
                                    >
                                        Edit Profile
                                    </Button>
                                ) : (
                                    <View style={{
                                        flexDirection: 'row',
                                        gap: ms(theme.spacing.s)
                                    }}>
                                        <Button
                                            variant="outlined"
                                            size="lg"
                                            onPress={handleEditToggle}
                                            style={{ flex: 1 }}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            variant="primary"
                                            size="md"
                                            onPress={handleSave}
                                            loading={updateUserLoading}
                                            style={{ flex: 1 }}
                                        >
                                            Save Changes
                                        </Button>
                                    </View>
                                )}
                            </View>
                        </View>
                    </ScrollView>
                )}
            </View>
        </KeyboardAvoidingView>
    );
};

export default MyAccountScreen;
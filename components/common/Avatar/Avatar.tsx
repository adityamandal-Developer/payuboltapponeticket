import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { mvs } from 'react-native-size-matters';
import { useTheme } from '../../../theme/ThemeProvider';

interface AvatarProps {
    size?: number; // Size in pixels
    source?: string; // Image URL
    initials?: string; // Display initials if no image
    backgroundColor?: string; // Custom background color
    borderWidth?: number;
    borderColor?: string;
    textColor?: string;
    onPress?: () => void;
    style?: object;
}

export const Avatar: React.FC<AvatarProps> = ({
    size = mvs(48), // Default size
    source,
    initials,
    backgroundColor,
    borderWidth = 0,
    borderColor,
    textColor,
    onPress,
    style,
}) => {
    const { theme } = useTheme();

    // Determine what to show in the avatar
    const renderContent = () => {
        if (source) {
            return (
                <Image
                    source={{ uri: source }}
                    style={[
                        styles.image,
                        {
                            width: size,
                            height: size,
                            borderRadius: size / 2,
                        },
                    ]}
                />
            );
        }

        return (
            <Text
                style={[
                    styles.initials,
                    {
                        color: textColor || theme.colors.white,
                        fontSize: size * 0.4, // Responsive font size based on avatar size
                    },
                ]}
            >
                {initials?.slice(0, 2).toUpperCase() || 'US'}
            </Text>
        );
    };

    const avatarStyle = {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: backgroundColor || theme.colors.primary[400],
        borderWidth,
        borderColor: borderColor || theme.colors.primary[300],
    };

    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            style={[styles.container, avatarStyle, style]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {renderContent()}
        </Container>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    image: {
        resizeMode: 'cover',
    },
    initials: {
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
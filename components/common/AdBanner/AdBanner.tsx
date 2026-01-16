import React from 'react';
import { Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Linking } from 'react-native';

interface AdBannerProps {
    imageUrl: string; // Image or GIF URL
    link?: string; // Optional link
}

const AdBanner: React.FC<AdBannerProps> = ({ imageUrl, link = 'https://www.google.com' }) => {
    const handlePress = () => {
        Linking.openURL(link).catch(err => console.error('Failed to open URL:', err));
    };

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={handlePress}
            style={styles.container}>
            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 60,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
});

export default AdBanner;

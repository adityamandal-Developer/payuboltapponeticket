import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { CustomText } from '../Text/CustomText';

interface EmptyStateProps {
    image: any;
    title: string;
    description?: string;
    imageWidth?: number;
    imageHeight?: number;
    variant?: 'default' | 'noPadding';
}

const EmptyState: React.FC<EmptyStateProps> = ({
    image,
    title,
    description,
    imageWidth = ms(300),
    imageHeight = mvs(250),
    variant = 'default',
}) => {
    const { theme } = useTheme();

    const styles = StyleSheet.create({
        container: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: variant === 'default' ? mvs(theme.spacing.xl) : 0,
        } as ViewStyle,
        image: {
            width: imageWidth,
            height: imageHeight,
            alignSelf: 'center',
        },
        title: {
            color: theme.colors.primary[500],
            fontWeight: 'bold',
            marginTop: variant === 'default' ? mvs(theme.spacing.m) : 0,
        },
        description: {
            color: theme.colors.textSecondary,
            marginTop: mvs(theme.spacing.s),
            textAlign: 'center',
            paddingHorizontal: ms(theme.spacing.xl),
        },
    });

    return (
        <View style={styles.container}>
            <Image source={image} style={styles.image} resizeMode="contain" />
            <CustomText variant={variant === 'default' ? "heading3" : "labelLarge"} style={styles.title}>
                {title}
            </CustomText>
            {description && (
                <CustomText variant="body1" style={styles.description}>
                    {description}
                </CustomText>
            )}
        </View>
    );
};

export default EmptyState;

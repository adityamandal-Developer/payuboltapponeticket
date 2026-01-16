import React from 'react';
import { View, Image, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { CustomText } from '../Text/CustomText';
import { SvgUri } from 'react-native-svg';

interface TransportationCardProps {
    style?: any;
    label: string;
    desc?: string;
    image: string | React.ReactNode;
    price?: string;
    onPress: () => void;
    imageSize?: number;
    disabled?: boolean;
}

const TransportationCard: React.FC<TransportationCardProps> = ({
    style,
    label,
    desc,
    image,
    onPress,
    disabled,
    imageSize = 100
}) => {
    const { theme } = useTheme();
    const isURL = typeof image === 'string';

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.container,
                {
                    backgroundColor: theme.colors.primaryBackdrop,
                    shadowColor: theme.colors.shadow,
                    borderColor: pressed ? theme.colors.primary[500] : theme.colors.borderLight,
                },
                style
            ]}
        >
            <View style={styles.content}>
                {isURL ? (
                    image.endsWith('.svg') ? (
                        <View style={[styles.imageContainer, { width: ms(imageSize), height: ms(imageSize) }]}>
                            <SvgUri
                                width="100%"
                                height="100%"
                                uri={image}
                            />
                        </View>
                    ) : (
                        <Image
                            source={{ uri: image }}
                            style={[styles.image, { width: ms(imageSize), height: ms(imageSize) }]}
                            resizeMode="contain"
                        />
                    )
                ) : (
                    <View style={[styles.imageContainer, { width: ms(imageSize), height: ms(imageSize) }]}>
                        {image}
                    </View>
                )}

                <View style={styles.textContainer}>
                    <CustomText variant="labelLarge" style={[styles.label, { color: theme.colors.text }]}>
                        {label}
                    </CustomText>
                    {desc && (
                        <CustomText variant="body2" style={[styles.desc, { color: theme.colors.textSecondary }]}>
                            {desc}
                        </CustomText>
                    )}
                </View>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: ms(8),
        borderWidth: 1,
        paddingHorizontal: ms(20),
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    imageContainer: {
        marginVertical: mvs(8),
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        marginVertical: mvs(8),
    },
    textContainer: {
        flex: 1,
        marginLeft: ms(16),
    },
    label: {
        textAlign: 'left',
    },
    desc: {
        textAlign: 'left',
        marginTop: mvs(4),
    },
});

export default TransportationCard;
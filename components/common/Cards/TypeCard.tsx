import React from 'react';
import { View, StyleSheet, Pressable, Image } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { CustomText } from '../Text/CustomText';
import ChevronRightIcon from '../../../assets/icons/ChevronRightIcon';

interface TypeCardProps {
    style?: any;
    imageSource: any;
    title: string;
    description?: string;
    showArrow?: boolean;
    onPress: () => void;
}

const TypeCard: React.FC<TypeCardProps> = ({
    style,
    imageSource,
    title,
    description,
    showArrow = true,
    onPress
}) => {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.container,
                {
                    backgroundColor: theme.colors.primaryBackdrop,
                    borderColor: pressed ? theme.colors.primary[500] : theme.colors.borderLight,
                    shadowColor: theme.colors.shadow,
                },
                style
            ]}
        >
            <View style={styles.content}>
                <Image
                    source={imageSource}
                    style={styles.image}
                    resizeMode="contain"
                />

                <View style={styles.textContainer}>
                    <CustomText variant="labelLarge" style={styles.title}>
                        {title}
                    </CustomText>
                    {description && (
                        <CustomText variant="body2" style={{ color: theme.colors.textTertiary }}>
                            {description}
                        </CustomText>
                    )}
                </View>

                {showArrow && (
                    <ChevronRightIcon size={ms(20)} color={theme.colors.textTertiary} />
                )}
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: ms(8),
        borderWidth: 1,
        padding: ms(16),
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    image: {
        width: ms(40),
        height: ms(40),
        marginRight: ms(12),
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontWeight: '600',
        marginBottom: mvs(4),
    },
});

export default React.memo(TypeCard);
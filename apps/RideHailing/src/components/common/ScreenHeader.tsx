import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    StyleProp,
    ViewStyle,
} from 'react-native';
import ChevronLeftIcon from '../../assets/icons/ChevronLeftIcon';

type ScreenHeaderProps = {
    title: string;
    onBackPress?: () => void;
    showBackButton?: boolean; // 👈 control visibility
    rightComponent?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
};

const ScreenHeader = ({
    title,
    onBackPress,
    showBackButton = true,
    rightComponent,
    style,
}: ScreenHeaderProps) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.leftSection}>
                {showBackButton && (
                    <TouchableOpacity style={styles.button} onPress={onBackPress}>
                        <ChevronLeftIcon size={20} color="#000000" />
                    </TouchableOpacity>
                )}

                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
            </View>

            {rightComponent && <View style={styles.rightSection}>{rightComponent}</View>}
        </View>
    );
};

export default ScreenHeader;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 20,
        paddingBottom: 16,
        height: 60,
        backgroundColor: 'transparent',
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    title: {
        fontSize: 20,
        lineHeight: 22.4,
        fontWeight: '600',
        color: '#000000',
    },
    button: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        borderWidth: 1,
        backgroundColor: 'white',
        borderColor: '#E5E7EB',
    },
    rightSection: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});

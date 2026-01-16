import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface SectionContainerProps {
    title?: string;
    showHeader?: boolean;
    children: React.ReactNode;
    style?: ViewStyle;
    titleStyle?: TextStyle;
    headerStyle?: ViewStyle;
}

const SectionContainer: React.FC<SectionContainerProps> = ({
    title,
    showHeader = true,
    children,
    style,
    titleStyle,
    headerStyle,
}) => {
    return (
        <View style={[styles.container, style]}>
            {showHeader && title ? (
                <View style={styles.headerWrapper}>
                    <View style={[styles.header, headerStyle]}>
                        <Text style={[styles.headerTitle, titleStyle]}>{title}</Text>
                    </View>
                </View>
            ) : null}

            <View style={styles.content}>{children}</View>
        </View>
    );
};

export default SectionContainer;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#EDEDED',
    },
    headerWrapper: {
        alignItems: 'flex-start',
    },
    header: {
        backgroundColor: '#234BB8',
        paddingHorizontal: 20,
        paddingVertical: 6,
        borderBottomRightRadius: 16,
        alignSelf: 'flex-start', // makes width fit content
    },
    headerTitle: {
        fontSize: 12,
        color: '#ffffff',
        fontWeight: '600',
    },
    content: {
        padding: 16,
    },
});

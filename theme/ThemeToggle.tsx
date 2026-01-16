import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from './ThemeProvider';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

const ThemeToggle = () => {
    const { isDark, toggleTheme, theme } = useTheme();

    const styles = StyleSheet.create({
        button: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: theme.spacing.s,
            borderRadius: theme.roundness,
            backgroundColor: theme.colors.surfaceVariant,
        },
        text: {
            marginLeft: theme.spacing.s,
            ...theme.typography.labelLarge,
            color: theme.colors.text,
        },
    });

    return (
        <TouchableOpacity
            style={styles.button}
            onPress={toggleTheme}
            activeOpacity={0.7}
        >
            <MaterialIcon
                name={isDark ? 'wb-sunny' : 'nights-stay'}
                size={theme.icons.medium}
                color={theme.colors.primary[500]}
            />
            <Text style={styles.text}>
                {isDark ? 'Switch to Light' : 'Switch to Dark'}
            </Text>
        </TouchableOpacity>
    );
};

export default ThemeToggle;
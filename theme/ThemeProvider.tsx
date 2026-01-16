import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { lightTheme, darkTheme, AppTheme } from '../theme';

type ThemeContextType = {
    theme: AppTheme;
    isDark: boolean;
    scheme: ColorSchemeName;
    setScheme: (scheme: 'light' | 'dark') => void;
    toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
    theme: lightTheme,
    isDark: false,
    scheme: 'light',
    setScheme: () => { },
    toggleTheme: () => { },
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const colorScheme = Appearance.getColorScheme();
    const [scheme, setScheme] = useState<ColorSchemeName>(colorScheme);
    // const isDark = scheme === 'dark';
    const isDark = false;

    // Memoize the theme to prevent unnecessary recalculations
    const theme = useMemo(() => (isDark ? darkTheme : lightTheme), [isDark]);

    useEffect(() => {
        const subscription = Appearance.addChangeListener(({ colorScheme }) => {
            setScheme(colorScheme);
        });
        return () => subscription.remove();
    }, []);

    const handleSetScheme = (newScheme: 'light' | 'dark') => {
        setScheme(newScheme);
    };

    const toggleTheme = () => {
        setScheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                isDark,
                scheme,
                setScheme: handleSetScheme,
                toggleTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
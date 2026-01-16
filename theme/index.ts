import { Theme } from './types';
import { lightColors, darkColors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { elevation } from './elevation';
import { icons } from './icons';
import { animations } from './animations';
import { buttonStyles } from './components/Button';
import { inputStyles } from './components/Input';
import { cardStyles } from './components/Card';
import { chipStyles } from './components/Chip';
import { badgeStyles } from './components/Badge';
// import { inputStyles } from './components/Input';
// import { cardStyles } from './components/Card';
// import { chipStyles } from './components/Chip';
// import { badgeStyles } from './components/Badge';

export const lightTheme: Theme = {
    colors: lightColors,
    spacing,
    typography,
    elevation,
    icons,
    animations,
    components: {
        button: buttonStyles,
        input: inputStyles,
        card: cardStyles,
        chip: chipStyles,
        badge: badgeStyles,
    },
    roundness: 8,
    config: {
        useSystemColorMode: true,
        initialColorMode: 'light',
    },
};

export const darkTheme: Theme = {
    colors: darkColors,
    spacing,
    typography,
    elevation,
    icons,
    animations,
    components: {
        button: buttonStyles,
        input: inputStyles,
        card: cardStyles,
        chip: chipStyles,
        badge: badgeStyles,
    },
    roundness: 8,
    config: {
        useSystemColorMode: true,
        initialColorMode: 'dark',
    },
};

export type AppTheme = typeof lightTheme;
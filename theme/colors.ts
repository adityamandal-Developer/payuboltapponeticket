import { ColorPalette, ThemeColors } from './types';

// Base colors
const baseColors = {
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    lightText: '#FFFFFF',
    darkText: '#000000',
};

// Main color palettes
const tealPalette: ColorPalette = {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6', // Primary teal (adjusted to match NativeBase's teal)
    // 500: '#00b0f0', // Primary teal (adjusted to match NativeBase's teal)
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
};

const rosePalette: ColorPalette = {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
    800: '#9f1239',
    900: '#881337',
};

const bluePalette: ColorPalette = {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
};

const customBluePalette: ColorPalette = {
    50: '#e0f7ff',
    100: '#b3e7fc',
    200: '#80d7fa',
    300: '#4dc6f7',
    400: '#26baf4',
    500: '#00b0f0', // main
    600: '#009cd8',
    700: '#0083b8',
    800: '#006b98',
    900: '#004d6b',
};


const emeraldPalette: ColorPalette = {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
};

const amberPalette: ColorPalette = {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
};

const grayPalette: ColorPalette = {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    // 800: '#262626',
    800: '#101519',
    // 900: '#171717',
    900: '#0b1014',
};

const coolGrayPalette: ColorPalette = {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
};

// Semantic color mappings (NativeBase style)
const semanticColors = {
    danger: rosePalette,
    error: rosePalette,
    success: emeraldPalette,
    warning: amberPalette,
    muted: grayPalette,
    info: bluePalette,
    secondary: coolGrayPalette,
    tertiary: emeraldPalette,
};

export const lightColors: ThemeColors = {
    ...baseColors,

    // Color palettes
    // primary: tealPalette,
    primary: customBluePalette,
    rose: rosePalette,
    blue: bluePalette,
    emerald: emeraldPalette,
    amber: amberPalette,
    gray: grayPalette,
    coolGray: coolGrayPalette,

    // Semantic colors
    ...semanticColors,

    // Background colors
    background: baseColors.white,
    surface: baseColors.white,
    surfaceVariant: grayPalette[100],

    // Text colors
    text: grayPalette[900],
    text2: baseColors.white,
    textSecondary: grayPalette[600],
    textTertiary: grayPalette[500],
    textOnPrimary: baseColors.white,
    textOnSecondary: baseColors.black,

    // Border colors
    border: grayPalette[300],
    borderLight: grayPalette[200],
    borderDark: grayPalette[400],

    // Shadow colors
    shadow: baseColors.black,

    // State colors
    disabled: grayPalette[100],
    overlay: 'rgba(0, 0, 0, 0.5)',
    backdrop: grayPalette[100],
    // primaryBackdrop: tealPalette[50],
    primaryBackdrop: customBluePalette[50],
    notification: rosePalette[500],
};

export const darkColors: ThemeColors = {
    ...baseColors,

    // Color palettes
    // primary: {
    //     ...tealPalette,
    //     500: '#2dd4bf', // Brighter teal for dark mode
    // },
    primary: customBluePalette,
    rose: rosePalette,
    blue: bluePalette,
    emerald: emeraldPalette,
    amber: amberPalette,
    gray: grayPalette,
    coolGray: coolGrayPalette,

    // Semantic colors
    ...semanticColors,

    // Background colors
    background: grayPalette[900],
    surface: grayPalette[800],
    surfaceVariant: grayPalette[700],

    // Text colors
    text: grayPalette[50],
    text2: baseColors.black,
    textSecondary: grayPalette[300],
    textTertiary: grayPalette[400],
    textOnPrimary: baseColors.white,
    textOnSecondary: baseColors.black,

    // Border colors
    border: grayPalette[700],
    borderLight: grayPalette[600],
    borderDark: grayPalette[400],

    // Shadow colors
    shadow: baseColors.white,

    // State colors
    disabled: grayPalette[600],
    overlay: 'rgba(0, 0, 0, 0.7)',
    // backdrop: 'rgba(0, 0, 0, 0.5)',
    backdrop: grayPalette[800],
    primaryBackdrop: grayPalette[700],
    notification: rosePalette[400],
};

// Additional exports for convenience
export const colorPalettes = {
    teal: tealPalette,
    rose: rosePalette,
    blue: bluePalette,
    emerald: emeraldPalette,
    amber: amberPalette,
    gray: grayPalette,
    coolGray: coolGrayPalette,
};
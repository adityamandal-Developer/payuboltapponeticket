import { TextStyle, ViewStyle } from "react-native";

export interface ColorPalette {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
}

export interface ThemeColors {
    // Base colors
    white: string;
    black: string;
    transparent: string;
    lightText: string;
    darkText: string;

    // Color palettes
    primary: ColorPalette;
    rose: ColorPalette;
    blue: ColorPalette;
    emerald: ColorPalette;
    amber: ColorPalette;
    gray: ColorPalette;
    coolGray: ColorPalette;

    // Semantic colors (NativeBase style)
    danger: ColorPalette;
    error: ColorPalette;
    success: ColorPalette;
    warning: ColorPalette;
    muted: ColorPalette;
    info: ColorPalette;
    secondary: ColorPalette;
    tertiary: ColorPalette;

    // Backgrounds
    background: string;
    surface: string;
    surfaceVariant: string;

    // Text
    text: string;
    text2: string;
    textSecondary: string;
    textTertiary: string;
    textOnPrimary: string;
    textOnSecondary: string;

    // Borders
    border: string;
    borderLight: string;
    borderDark: string;

    // Shadow
    shadow: string;

    // States
    disabled: string;
    overlay: string;
    backdrop: string;
    primaryBackdrop: string;
    notification: string;
}

export interface ThemeSpacing {
    none: number;
    xxs: number;
    xs: number;
    s: number;
    m: number;
    l: number;
    xl: number;
    xxl: number;
    xxxl: number;
}

export interface ThemeTypography {
    displayLarge: TextStyle;
    displayMedium: TextStyle;
    displaySmall: TextStyle;
    headlineLarge: TextStyle;
    headlineMedium: TextStyle;
    headlineSmall: TextStyle;
    titleLarge: TextStyle;
    titleMedium: TextStyle;
    titleSmall: TextStyle;
    bodyLarge: TextStyle;
    bodyMedium: TextStyle;
    bodySmall: TextStyle;
    labelLarge: TextStyle;
    labelMedium: TextStyle;
    labelSmall: TextStyle;
}

export interface ThemeElevation {
    level0: ViewStyle;
    level1: ViewStyle;
    level2: ViewStyle;
    level3: ViewStyle;
    level4: ViewStyle;
    level5: ViewStyle;
}

export interface ThemeIcons {
    tiny: number;
    small: number;
    medium: number;
    large: number;
    xlarge: number;
    xxlarge: number;
    colors: {
        active: string;
        inactive: string;
        disabled: string;
    };
}

export interface ThemeAnimations {
    quick: number;
    standard: number;
    entering: number;
    exiting: number;
    complex: number;
}

export interface ThemeComponents {
    button: {
        borderRadius: number;
        minHeight: number;
        paddingHorizontal: number;
        justifyContent?: ViewStyle['justifyContent'];
        alignItems?: ViewStyle['alignItems'];
        flexDirection?: ViewStyle['flexDirection'];
        variants: {
            primary: ButtonVariant;
            secondary: ButtonVariant;
            text: ButtonVariant;
            outlined: ButtonVariant;
            link: ButtonVariant;
        };
        icon: {
            size: keyof ThemeIcons;
            marginRight: number;
            primary: { color: string };
            secondary: { color: string };
            text: { color: string };
            outlined: { color: string };
            link: { color: string };
        };
        disabled: {
            opacity: number;
        };
        loading: {
            marginRight: number;
        };
    };
    input: {
        borderRadius: number;
        borderWidth: number;
        paddingHorizontal: number;
        paddingVertical: number;
        height: number;
        variants: {
            default: InputVariant;
            filled: InputVariant;
            outlined: InputVariant;
        };
        textStyle: TextStyle;
        placeholderTextColor: string;
    };
    card: {
        borderRadius: number;
        padding: number;
        margin: number;
        variants: {
            elevated: CardVariant;
            outline: CardVariant;
            filled: CardVariant;
        };
    };
    chip: {
        borderRadius: number;
        paddingHorizontal: number;
        paddingVertical: number;
        variants: {
            solid: ChipVariant;
            outline: ChipVariant;
            subtle: ChipVariant;
        };
        textStyle: TextStyle;
    };
    badge: {
        borderRadius: number;
        paddingHorizontal: number;
        paddingVertical: number;
        minWidth: number;
        variants: {
            solid: BadgeVariant;
            outline: BadgeVariant;
            subtle: BadgeVariant;
        };
        textStyle: TextStyle;
    };
}

// Add these type definitions
export interface ButtonVariant {
    viewStyle: ViewStyle;
    textStyle: TextStyle;
}

export interface InputVariant {
    backgroundColor: string;
    borderColor: string;
    borderWidth?: number;
}

export interface CardVariant {
    backgroundColor: string;
    borderColor?: string;
    borderWidth?: number;
}

export interface ChipVariant {
    backgroundColor: string;
    borderColor?: string;
    borderWidth?: number;
}

export interface BadgeVariant {
    backgroundColor: string;
    borderColor?: string;
    borderWidth?: number;
}

export interface Theme {
    colors: ThemeColors;
    spacing: ThemeSpacing;
    typography: ThemeTypography;
    elevation: ThemeElevation;
    icons: ThemeIcons;
    animations: ThemeAnimations;
    components: ThemeComponents;
    roundness: number;
    config: {
        useSystemColorMode: boolean;
        initialColorMode: 'light' | 'dark';
    };
}
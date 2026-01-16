// theme/utils.ts
import { ColorValue } from 'react-native';
import { AppTheme } from '.';

export const resolveThemeColor = (theme: AppTheme, color?: ColorValue): ColorValue | undefined => {
    if (!color) return undefined;

    // If it's already a direct color value (hex, rgb, etc.)
    if (typeof color === 'string') {
        // Handle direct color values
        if (color.startsWith('#') || color.startsWith('rgb') || color === 'transparent') {
            return color;
        }

        // Handle theme color references
        const parts = color.split('.');
        let current: any = theme.colors;

        for (const part of parts) {
            if (current[part] === undefined) {
                console.warn(`Color not found in theme: ${color}`);
                return undefined;
            }
            current = current[part];
        }

        return current;
    }

    // For OpaqueColorValue or other ColorValue types, return as-is
    return color;
};
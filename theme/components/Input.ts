import { ThemeComponents } from '../types';

export const inputStyles: ThemeComponents['input'] = {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 48,
    variants: {
        default: {
            backgroundColor: 'surface',
            borderColor: 'border',
        },
        filled: {
            backgroundColor: 'surfaceVariant',
            borderColor: 'transparent',
        },
        outlined: {
            backgroundColor: 'transparent',
            borderColor: 'primary.500',
        },
    },
    textStyle: {
        fontSize: 14,
        color: 'text',
    },
    placeholderTextColor: 'textTertiary',
};
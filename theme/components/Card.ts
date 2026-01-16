import { ThemeComponents } from '../types';

export const cardStyles: ThemeComponents['card'] = {
    borderRadius: 12,
    padding: 16,
    margin: 8,
    variants: {
        elevated: {
            backgroundColor: 'surface',
            borderColor: 'transparent',
        },
        outline: {
            backgroundColor: 'surface',
            borderColor: 'border',
            borderWidth: 1,
        },
        filled: {
            backgroundColor: 'surfaceVariant',
            borderColor: 'transparent',
        },
    },
};
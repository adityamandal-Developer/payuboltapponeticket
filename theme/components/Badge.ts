import { ThemeComponents } from '../types';

export const badgeStyles: ThemeComponents['badge'] = {
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 24,
    variants: {
        solid: {
            backgroundColor: 'primary.500',
            borderColor: 'transparent',
        },
        outline: {
            backgroundColor: 'transparent',
            borderColor: 'primary.500',
            borderWidth: 1,
        },
        subtle: {
            backgroundColor: 'primary.100',
            borderColor: 'transparent',
        },
    },
    textStyle: {
        fontSize: 12,
        fontWeight: '600',
        color: 'textOnPrimary', // Will be overridden for non-solid variants
    },
};
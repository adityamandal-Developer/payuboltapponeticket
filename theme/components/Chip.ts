import { ThemeComponents } from '../types';

export const chipStyles: ThemeComponents['chip'] = {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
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
        fontSize: 14,
        fontWeight: '500',
        color: 'textOnPrimary', // Will be overridden for non-solid variants
    },
};
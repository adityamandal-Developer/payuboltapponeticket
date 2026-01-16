import { ViewStyle, TextStyle } from 'react-native';
import { ThemeComponents } from '../types';
import { ms, mvs } from 'react-native-size-matters';

export const buttonStyles: ThemeComponents['button'] = {
    borderRadius: 8,
    minHeight: 48,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    variants: {
        primary: {
            viewStyle: {
                backgroundColor: 'primary.500',
                borderColor: 'transparent',
            },
            textStyle: {
                color: 'textOnPrimary',
                fontSize: 16,
                fontWeight: '500',
            }
        },
        secondary: {
            viewStyle: {
                backgroundColor: 'secondary.200',
                borderColor: 'transparent',
            },
            textStyle: {
                color: 'textOnSecondary',
                fontSize: 14,
                fontWeight: '500',
            }
        },
        text: {
            viewStyle: {
                backgroundColor: 'transparent',
                paddingHorizontal: 8,
                borderColor: 'transparent',
            },
            textStyle: {
                color: 'primary.500',
                fontSize: 14,
                fontWeight: '500',
            }
        },
        outlined: {
            viewStyle: {
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: 'primary.500',
            },
            textStyle: {
                color: 'primary.500',
                fontSize: 16,
                fontWeight: '500',
            }
        },
        link: {
            viewStyle: {
                backgroundColor: 'transparent',
                borderColor: 'transparent',
                paddingHorizontal: 8,
                minHeight: 36,
            },
            textStyle: {
                color: 'primary.500',
                fontSize: 14,
                fontWeight: '500',
                textDecorationLine: 'underline',
            }
        },
    },
    icon: {
        size: 'medium',
        marginRight: 8,
        primary: {
            color: 'textOnPrimary',
        },
        secondary: {
            color: 'textOnSecondary',
        },
        text: {
            color: 'primary.500',
        },
        outlined: {
            color: 'primary.500',
        },
        link: {
            color: 'primary.500',
        },
    },
    disabled: {
        opacity: 0.7,
    },
    loading: {
        marginRight: 8,
    },
};
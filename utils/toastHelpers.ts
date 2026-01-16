import Toast from 'react-native-toast-message';

export const showToast = {
    success: (message: string, subMessage?: string) => {
        Toast.show({
            type: 'success',
            text1: message,
            text2: subMessage,
            visibilityTime: 4000,
            autoHide: true,
            topOffset: 50,
        });
    },
    error: (message: string, subMessage?: string) => {
        Toast.show({
            type: 'error',
            text1: message,
            text2: subMessage,
            visibilityTime: 5000,
            autoHide: true,
            topOffset: 50,
        });
    },
    info: (message: string, subMessage?: string) => {
        Toast.show({
            type: 'info',
            text1: message,
            text2: subMessage,
            visibilityTime: 3000,
            autoHide: true,
            topOffset: 50,
        });
    },
};
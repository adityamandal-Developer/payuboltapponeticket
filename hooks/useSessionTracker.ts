import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutateEndSession, useMutateStartSession } from '../services/apis/session/hooks';

export default function useSessionTracker(userId: string) {
    const appState = useRef(AppState.currentState);
    const sessionId = useRef<string | null>(null);
    const { mutateAsync: startSession, isPending: startSessionLoading } = useMutateStartSession(data => {

    })
    const { mutateAsync: endSession, isPending: endSessionLoading } = useMutateEndSession(data => {

    })
    useEffect(() => {
        const handleAppStateChange = async (nextAppState: any) => {
            if (
                appState.current.match(/inactive|background/) &&
                nextAppState === 'active'
            ) {
                // App came to foreground
                sessionId.current = `${userId}-${Date.now()}`;
                startSession({ sessionId: sessionId.current })
                await AsyncStorage.setItem('sessionId', sessionId.current);
            }

            if (
                appState.current === 'active' &&
                nextAppState.match(/inactive|background/)
            ) {
                // App going to background
                const storedSessionId = await AsyncStorage.getItem('sessionId');
                endSession({ sessionId: storedSessionId || "" });
            }

            appState.current = nextAppState;
        };

        const subscription = AppState.addEventListener('change', handleAppStateChange);
        return () => subscription.remove();
    }, []);
}

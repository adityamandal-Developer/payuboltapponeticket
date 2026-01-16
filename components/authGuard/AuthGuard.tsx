import React, { ReactNode, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { BaseScreens, BaseStackNavigationProp } from '../../navigation/BaseStack';
import { useFetchLoggedInUser } from '../../services/apis/auth/hooks';
import FullScreenLoader from '../common/Loaders/FullScreenLoader';

type Props = {
    children: ReactNode;
};

const AuthGuard = ({ children }: Props) => {
    const navigation = useNavigation<BaseStackNavigationProp>(); // Full navigation object
    const { data: loggedInUser, isLoading: loggedInUserLoading, isRefetching } = useFetchLoggedInUser();

    // Check if the user needs to be redirected to the UnAuthStack
    const shouldRedirect = !loggedInUserLoading && !isRefetching && (!loggedInUser || loggedInUser.status === 'error');

    useEffect(() => {
        if (shouldRedirect) {
            // Use `reset` to ensure navigation stack is correctly set up
            navigation.reset({
                index: 0,
                routes: [{ name: BaseScreens.UnAuthStack }],
            });
        }
    }, [shouldRedirect, navigation]);

    if (loggedInUserLoading) {
        return <FullScreenLoader />;
    }

    // Render children only if the user is successfully logged in
    if (loggedInUser?.status === 'success') {
        return <>{children}</>;
    } else {
        return <FullScreenLoader />
    }
};

export default AuthGuard;

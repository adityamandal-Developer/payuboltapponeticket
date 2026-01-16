import { createContext, Dispatch, SetStateAction, useContext, useEffect, useRef, useState } from "react";
import { getToken, removeToken, setToken as setAuthToken } from "../utils/authStorage";
import { useLoginUser, useSetFcmToken } from "../services/auth/hooks";
import { AppProps } from "../App";
import { ActivityIndicator, Text, View } from "react-native";
import { KEY_ID } from "../utils/env";

interface AuthContextProps {
    token: string | null;
    setToken: Dispatch<SetStateAction<string | null>>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

interface props {
    children: React.ReactNode;
    user: AppProps;
}

export const AuthProvider = ({ children, user }: props) => {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const { mutate } = useLoginUser();
    const { mutate: setFcmToken } = useSetFcmToken();
    useEffect(() => {
        const getAuthToken = async () => {
            setLoading(true);
            const t = await getToken(user.contact.toString());
            if (!t) {
                mutate({
                    name: user.name,
                    contact: user.contact,
                    email: user.email,
                    key: KEY_ID || ""
                }, res => {
                    if (res.authToken) {
                        setToken(res.authToken);
                        setAuthToken(res.authToken, user.contact.toString());
                    } else {
                        setToken(null);
                        removeToken();
                    }
                });
            } else {
                setToken(t);
            }
            setLoading(false);
        }
        getAuthToken();

    }, [token, user.contact]);

    useEffect(() => {
        if (user.fcmToken) {
            setFcmToken({
                fcmToken: user.fcmToken
            })
        }
    }, [user.fcmToken]);

    return (
        <AuthContext.Provider value={{
            token, setToken
        }}>
            {
                loading
                    ?
                    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                        <ActivityIndicator size="large" />
                    </View>
                    :
                    !token
                        ?
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text>Token not generated</Text>
                        </View>
                        :
                        children
            }
        </AuthContext.Provider>
    )
}

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext must be used within a AuthProvider');
    }
    return context;
};
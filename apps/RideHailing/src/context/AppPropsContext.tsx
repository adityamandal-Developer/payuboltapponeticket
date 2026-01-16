import { createContext, useContext } from "react";

interface AppPropsContextProps {
    onPressBackRideFlow?: () => void;
    onBackPressOrderDetailsScreen?: () => void;
}

const AppPropsContext = createContext<AppPropsContextProps | undefined>(undefined);

interface props {
    children: React.ReactNode;
    onPressBackRideFlow?: () => void;
    onBackPressOrderDetailsScreen?: () => void;
}

export const AppPropsProvider = ({ children, onPressBackRideFlow, onBackPressOrderDetailsScreen }: props) => {

    return (
        <AppPropsContext.Provider value={{
            onPressBackRideFlow,
            onBackPressOrderDetailsScreen
        }}>
            {children}
        </AppPropsContext.Provider>
    )
}

export const useAppPropsContext = () => {
    const context = useContext(AppPropsContext);
    if (!context) {
        throw new Error('useAppPropsContext must be used within a AppPropsProvider');
    }
    return context;
};
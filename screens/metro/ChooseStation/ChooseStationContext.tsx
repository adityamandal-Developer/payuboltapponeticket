import { createContext, Dispatch, SetStateAction, useContext, useState } from "react";

interface ChooseStationContextProps {
    search: string;
    setSearch: Dispatch<SetStateAction<string>>;
}

const ChooseStationContext = createContext<ChooseStationContextProps | undefined>(undefined);

interface props {
    children: React.ReactNode;
}

export const ChooseStationProvider = ({ children }: props) => {
    const [search, setSearch] = useState('');
    return (
        <ChooseStationContext.Provider value={{
            search, setSearch
        }}>
            {children}
        </ChooseStationContext.Provider>
    )
}

export const useChooseStationContext = () => {
    const context = useContext(ChooseStationContext);
    if (!context) {
        throw new Error('useChooseStationContext must be used within a ChooseStationProvider');
    }
    return context;
};
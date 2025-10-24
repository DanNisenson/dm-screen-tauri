import { createContext, useContext, useState } from "react";

type NavigationContextType = {
    path: string;
    navigate: (path: string) => void;
};

const NavigationContext = createContext<NavigationContextType | undefined>(
    undefined
);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
    const [path, setPath] = useState<string>("/characters");
    const navigate = (p: string) => setPath(p);
    return (
        <NavigationContext.Provider value={{ path, navigate }}>
            {children}
        </NavigationContext.Provider>
    );
}

export function useNavigation() {
    const ctx = useContext(NavigationContext);
    if (!ctx)
        throw new Error("useNavigation must be used within NavigationProvider");
    return ctx;
}

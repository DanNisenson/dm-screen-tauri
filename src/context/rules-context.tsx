import { createContext, useContext, useMemo, useState } from "react";
import { Rules } from "../models/rules";

interface RulesContextType {
    rules: Rules | undefined;
    setRules: (rules: Rules) => void;
}

const RulesContext = createContext<RulesContextType | undefined>(undefined);

export function RulesProvider({ children }: { children: React.ReactNode }) {
    const [rules, setRules] = useState<Rules | undefined>(undefined);

    const value = useMemo(
        () => ({
            rules,
            setRules,
        }),
        [rules, setRules]
    );

    return (
        <RulesContext.Provider value={value}>{children}</RulesContext.Provider>
    );
}

export function useRules() {
    const context = useContext(RulesContext);
    if (context === undefined) {
        throw new Error("useRules must be used within a RulesProvider");
    }
    return context;
}

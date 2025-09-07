import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Rules } from "../models/rules";
import { invoke } from "@tauri-apps/api/core";

interface RulesContextType {
    rules: Rules | undefined;
    setRules: (rules: Rules) => void;
    isLoading: boolean;
}

const RulesContext = createContext<RulesContextType | undefined>(undefined);

export function RulesProvider({ children }: { children: React.ReactNode }) {
    const [rules, setRules] = useState<Rules | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRules = async () => {
            try {
                const rulesJson = await invoke<string>("get_rules");
                setRules(JSON.parse(rulesJson));
            } catch (error) {
                console.error("Failed to fetch rules:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRules();
    }, [setRules]);

    const value = useMemo(
        () => ({
            rules,
            setRules,
            isLoading,
        }),
        [rules, setRules, isLoading]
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

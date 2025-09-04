import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import "./App.css";
import { RulesProvider, useRules } from "./context/rules-context";
import Layout from "./layout/layout";
import { Rules } from "./models/rules";
import CharactersPage from "./pages/CharactersPage";
import { ThemeProvider } from "./theme/theme-provider";

function App() {
    return (
        <RulesProvider>
            <ThemeProvider defaultTheme="dark">
                <Layout>
                    <WithRules>
                        <CharactersPage />
                    </WithRules>
                </Layout>
            </ThemeProvider>
        </RulesProvider>
    );
}

function WithRules({ children }: { children: React.ReactNode }) {
    const { setRules } = useRules();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRules = async () => {
            try {
                const rulesData = await invoke<Rules>("get_rules");
                setRules(rulesData);
            } catch (error) {
                console.error("Failed to fetch rules:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRules();
    }, [setRules]);

    return <>{isLoading ? <div>Loading...</div> : children}</>;
}

export default App;

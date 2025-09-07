import "./App.css";
import { RulesProvider, useRules } from "./context/rules-context";
import { ThemeProvider } from "./context/theme-provider";
import Layout from "./layout/layout";
import CharactersPage from "./characters/2_infra/ui/pages/CharactersPage";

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
    const { isLoading } = useRules();

    return <>{isLoading ? <div>Loading...</div> : children}</>;
}

export default App;

import { useState } from "react";
import "./App.css";
import { RulesProvider, useRules } from "./context/rules-context";
import { ThemeProvider } from "./context/theme-provider";
import Layout from "./layout/layout";
import { Page, PAGES } from "./routes/pages";

function App() {
    const [page, setPage] = useState<Page>("characters");

    return (
        <ThemeProvider defaultTheme="dark">
            <RulesProvider>
                <Layout setPage={setPage}>
                    <WithRules>{PAGES[page].component}</WithRules>
                </Layout>
            </RulesProvider>
        </ThemeProvider>
    );
}

function WithRules({ children }: { children: React.ReactNode }) {
    const { isLoading } = useRules();

    return <>{isLoading ? <div>Loading...</div> : children}</>;
}

export default App;

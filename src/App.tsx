import "./App.css";
import { DebugMenu } from "./components/debug/DebugMenu";
import { Toaster } from "./components/ui/sonner";
import {
    NavigationProvider,
    useNavigation,
} from "./context/navigation-context";
import { RulesProvider, useRules } from "./context/rules-context";
import { ThemeProvider } from "./context/theme-provider";
import Layout from "./layout/layout";
import { matchRoute } from "./routes/router";

function App() {
    return (
        <ThemeProvider defaultTheme="dark">
            <RulesProvider>
                <NavigationProvider>
                    <Layout>
                        <WithRules>
                            <Content />
                            <DebugMenu />
                            <Toaster />
                        </WithRules>
                    </Layout>
                </NavigationProvider>
            </RulesProvider>
        </ThemeProvider>
    );
}

function WithRules({ children }: { children: React.ReactNode }) {
    const { isLoading } = useRules();

    return <>{isLoading ? <div>Loading...</div> : children}</>;
}

function Content() {
    const { path } = useNavigation();
    const { render, params } = matchRoute(path);
    return <>{render(params)}</>;
}

export default App;

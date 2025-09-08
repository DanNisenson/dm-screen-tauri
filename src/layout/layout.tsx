import { SidebarProvider } from "@/components/ui/sidebar";
import { Page } from "@/routes/pages";
import { AppSidebar } from "./app-sidebar";

export default function Layout({
    children,
    setPage,
}: {
    children: React.ReactNode;
    setPage: (page: Page) => void;
}) {
    return (
        <SidebarProvider open={false}>
            <AppSidebar setPage={setPage} />
            <main className="p-3 h-dvh grow">{children}</main>
        </SidebarProvider>
    );
}

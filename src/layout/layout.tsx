import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider open={false}>
            <AppSidebar />
            <main className="p-3 h-dvh grow">{children}</main>
        </SidebarProvider>
    );
}

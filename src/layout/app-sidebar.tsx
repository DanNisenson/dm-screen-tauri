import { Angry, Smile, Swords } from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Page, PAGES } from "@/routes/pages";

export function AppSidebar({ setPage }: { setPage: (page: Page) => void }) {
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="pb-10">Hi!</SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {Object.entries(PAGES).map(([key, value]) => (
                                <SidebarMenuItem key={value.title}>
                                    <SidebarMenuButton
                                        onClick={() => setPage(key as Page)}
                                    >
                                        <value.icon />
                                        <span>{value.title}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}

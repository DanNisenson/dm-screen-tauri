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
import { SIDEBAR_PAGES } from "@/routes/pages";
import { useNavigation } from "@/context/navigation-context";

export function AppSidebar() {
    const { navigate } = useNavigation();
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="pb-10">Hi!</SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {Object.entries(SIDEBAR_PAGES).map(
                                ([key, value]) => (
                                    <SidebarMenuItem key={value.title}>
                                        <SidebarMenuButton
                                            onClick={() => navigate(`/${key}`)}
                                        >
                                            <value.icon />
                                            <span>{value.title}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}

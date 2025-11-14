
"use client";

import {
    LayoutDashboard,
    Bot,
    BarChart3,
    Settings,
    Code,
    ShoppingBag,
    TrendingUp,
    Star,
    Shapes
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/recommendations", label: "Recommendations", icon: Shapes },
    { href: "/dashboard/pricing", label: "Pricing Engine", icon: TrendingUp },
    { href: "/dashboard/inventory", label: "Inventory", icon: ShoppingBag },
    { href: "/dashboard/assistant", label: "AI Assistant", icon: Bot },
    { href: "/dashboard/reviews", label: "Reviews", icon: Star },
    { href: "/dashboard/integration", label: "Integration", icon: Code },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarRail />
        <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
                <BarChart3 className="w-8 h-8 text-primary" />
                <h1 className="text-xl font-headline font-semibold text-primary-foreground group-data-[collapsible=icon]:hidden">CommerceAI</h1>
            </div>
            <SidebarTrigger className="absolute right-0 top-3 md:hidden" />
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                {menuItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname === item.href}
                            tooltip={{
                                children: item.label,
                            }}
                        >
                            <Link href={item.href}>
                                <item.icon />
                                <span>{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton
                        asChild
                        isActive={pathname === "/dashboard/settings"}
                        tooltip={{
                            children: "Settings",
                        }}
                    >
                        <Link href="/dashboard/settings">
                            <Settings />
                            <span>Settings</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
    </Sidebar>
  );
}

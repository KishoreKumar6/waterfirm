import {
  Users,
  Home,
  FileChartColumn,
  Lock,
  Clock7,
  ChartLine,
  CircleQuestionMark,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", icon: Home, url: "/tenant-home" },
  { title: "Analytics", icon: ChartLine, url: "/tenant/analytics" },
  { title: "Custom Profile", icon: Clock7, url: "/tenant/custom-profile" },
  { title: "My Bills", icon: FileChartColumn, url: "/tenant/invoice" },
  { title: "Family Centre", icon: Users, url: "/tenant/familyManagement" },
  {
    title: "Knowledge Hub",
    icon: CircleQuestionMark,
    url: "/tenant/knowledge-hub",
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-gray-200 border z-100">
      <SidebarContent className="bg-white dark:bg-[#1c1b22]">
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className="flex gap-3 items-center mt-3">
              <Image
                src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/twf.png"
                width={40}
                height={10}
                alt="image"
              />
              <p className="text-[22px]">
                the<span className="text-cyan-700 font-bold">water</span>firm
              </p>
              <Lock className="text-gray-500 hover:cursor-pointer" size={22} />
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-4 px-1">
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      className={`px-6 h-10 mt-1 text-[17px] ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500 to-[#4cddef] hover:bg-[#4cddef] shadow-lg hover:text-white text-white "
                          : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                      asChild
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

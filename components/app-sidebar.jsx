"use client";
import {
  Users,
  Home,
  FileChartColumn,
  Lock,
  Clock7,
  ChartLine,
  CircleQuestionMark,
  LockOpen,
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
import { pathName } from "@/utils/constants";

const items = [
  { title: "Dashboard", icon: Home, url: pathName.tenantHome },
  { title: "Analytics", icon: ChartLine, url: pathName.analytics },
  { title: "Custom Profile", icon: Clock7, url: pathName.custom },
  { title: "My Bills", icon: FileChartColumn, url: pathName.invoice },
  { title: "Family Centre", icon: Users, url: pathName.family },
  {
    title: "Knowledge Hub",
    icon: CircleQuestionMark,
    url: pathName.Knowledge,
  },
];

export function AppSidebar({ collapsed, setCollapsed }) {
  const pathname = usePathname();

  return (
    <Sidebar
      className={`border-gray-200 border dark:border-gray-700 z-100 transition-all duration-300  ${
        collapsed ? "w-21 hover:w-64" : "w-64"
      }`}
    >
      <SidebarContent className="bg-white dark:bg-[#1f1d36]">
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className="flex gap-3 items-center mt-3 justify-between group">
              <Image
                src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/twf.png"
                width={40}
                height={10}
                alt="image"
                className={`transition-all duration-300 ${
                  collapsed ? "ml-2 group-hover:ml-0" : ""
                }`}
              />{" "}
              <div
                className={`group-hover:block group-hover:w-full transition-all duration-300 ${
                  collapsed ? "hidden w-0" : "block w-full"
                }`}
              >
                <p className="text-[22px]">
                  the<span className="text-cyan-700 font-bold">water</span>
                  firm
                </p>
              </div>
              <button
                onClick={() => setCollapsed(!collapsed)}
                className={`p-2 hover:cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 group-hover:block group-hover:w-full transition-all duration-300 ${
                  collapsed ? "hidden w-0" : "block w-full"
                }`}
              >
                {collapsed ? <LockOpen size={20} /> : <Lock size={20} />}
              </button>
            </div>
          </SidebarGroupLabel>

          <SidebarGroupContent className="mt-4 px-1">
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      className={`px-5 h-10 mt-1 text-[17px] flex items-center gap-2 ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500 to-[#4cddef] shadow-lg text-white hover:text-white"
                          : "text-gray-500 hover:bg-gray-100 dark:hover:text-gray-500 dark:hover:dark:bg-black/20"
                      }`}
                      asChild
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span
                          className={`group-hover:block group-hover:w-full transition-all duration-300 ${
                            collapsed ? "hidden w-0" : "block w-full"
                          } `}
                        >
                          {item.title}
                        </span>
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

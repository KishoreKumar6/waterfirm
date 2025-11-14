"use client";
import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

export default function layout({ children }) {
  const sideBarButtons = [
    { title: "Dashboard", icon: "", path: "/tenant-home" },
    { title: "Analytics", icon: "", path: "/analytics" },
    { title: "Custom Profile", icon: "", path: "/custom-profile" },
    { title: "My Bills", icon: "", path: "/my-bills" },
    { title: "Family Centre", icon: "", path: "/family-centre" },
    { title: "Knowledge Hub", icon: "", path: "/knowledge-hub" },
  ];
  return (
    <div className="w-full h-full border">
      <div className="flex w-full h-full">
        <SidebarProvider>
          <Sidebar>
            <AppSidebar />
          </Sidebar>
          <div className="w-full">
            <SidebarTrigger />
            {children}
          </div>{" "}
        </SidebarProvider>
      </div>
    </div>
  );
}

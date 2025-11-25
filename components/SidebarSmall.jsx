import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import {
  Users,
  Home,
  FileChartColumn,
  Lock,
  Clock7,
  ChartLine,
  CircleQuestionMark,
} from "lucide-react";

const SidebarSmall = ({ modalOpen, setModalOpen }) => {
  const router = useRouter();
  const pathname = usePathname();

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

  return (
    <div>
      {modalOpen && (
        <div className="fixed z-100 inset-0 bg-black/50 bg-opacity-30">
          <div className="bg-white w-70 h-screen">
            <div className="flex justify-between items-center py-10 px-2">
              <div
                className="flex gap-3 hover:cursor-pointer"
                onClick={() => router.push("/")}
              >
                {/* <Image className="w-10 lg:w-12" alt="image" /> */}
                <p className="text-[24px] items-center flex text-[#3843fe] font-bold"></p>
              </div>

              <div
                className="font-bold hover:cursor-pointer px-2 py-1 rounded-full hover:bg-gray-100"
                onClick={() => setModalOpen(false)}
              >
                X
              </div>
            </div>

            <Sheet>
              <SheetTrigger>Open</SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Are you absolutely sure?</SheetTitle>
                  <SheetDescription>
                    This action cannot be undone. This will permanently delete
                    your account and remove your data from our servers.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>

            <div className="text-center absolute bottom-10 py-7 text-xs px-3">
              <p className="text-gray-500">#ProudTenant</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SidebarSmall;

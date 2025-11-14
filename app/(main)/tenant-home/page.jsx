import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  CircleQuestionMark,
  Maximize2,
  MoonStar,
  Bell,
  User,
  Mail,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const tenantHome = () => {
  return (
    <div className="w-full lg:w-[78%] mx-auto">
      {/* {Header} */}
      <div className="border border-gray-200 rounded-md w-full py-3 -mt-3 px-4 flex gap-1 justify-end">
        <Badge
          variant="default | outline | secondary | destructive"
          className="bg-[#ff9f43] h-8 mt-1 text-white text-sm px-4"
        >
          Verification Pending
          <CircleQuestionMark />
        </Badge>
        <div className="hover:bg-gray-100 hover:cursor-pointer px-2 rounded-full">
          <div className="border hover:bg-gray-100 h-fit mt-2 px-1 py-1 rounded-lg flex items-center">
            <Maximize2 size={17} />
          </div>
        </div>
        <div className=" h-fit hover:bg-gray-100 hover:cursor-pointer px-2 py-2 rounded-full text-gray-500 flex items-center">
          <MoonStar size={22} />
        </div>
        <div className=" h-fit hover:bg-gray-100 hover:cursor-pointer px-2 py-2 rounded-full text-gray-500 flex items-center">
          <Bell size={22} />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="h-fit px-4 bg-gray-100 py-2 rounded-full text-gray-500 flex items-center hover:cursor-pointer">
            N
          </DropdownMenuTrigger>
          <DropdownMenuContent className="border-gray-200 w-65 mt-4 mr-40">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="">
              <DropdownMenuItem className="text-lg ">
                Refer a Friend
              </DropdownMenuItem>
            </div>
            <div className="">
              <DropdownMenuItem className="text-lg flex ">
                <User size={20} />
                My Profile
              </DropdownMenuItem>
            </div>
            <div className="">
              <DropdownMenuItem className="text-lg">
                {" "}
                <Mail />
                Notification
              </DropdownMenuItem>
            </div>
            <div >
              <DropdownMenuItem className="text-lg  text-red-600">
                {" "}
                <LogOut className="text-red-500" />
                Logout
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* {Body} */}
      <div></div>
    </div>
  );
};

export default tenantHome;

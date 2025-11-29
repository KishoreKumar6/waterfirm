"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CircleQuestionMark, Bell, User, Mail, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Fullscreen from "@/components/fullScreen";
import { Icon } from "@iconify/react";
import moment from "moment";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Users, Home, FileChartColumn, Clock7, ChartLine } from "lucide-react";
import { TOKEN_KEY, getHeaders } from "@/utils/constants";

const Header = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const { setTheme } = useTheme();
  const PUBLIC_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const pathname = usePathname();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tn/consumer/notification?page=1&size=3`,
          {
            headers: getHeaders(token),
          }
        );
        setData(response.data);
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.delete(
        `${PUBLIC_ENDPOINT}/api/v1/acc/profile/logout`,
        {
          headers: getHeaders(token),
        }
      );

      if (response.status === 200) {
        localStorage.removeItem(TOKEN_KEY);
        toast.success("Logged out successfully!");
        router.push("/login");
      }
    } catch (err) {
      toast.error("Error Logging Out!...");
    } finally {
      setLoading(false);
    }
  };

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

  const HandleClearAll = async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.get(
        `https://twfroute.perisync.work/api/v1/tn/consumer/notification/hide?ID=-1`,
        {
          headers: getHeaders(token),
        }
      );
      toast.success("All Notifications Cleared Successfully!...");
    } catch (err) {
      toast.error("Failed to clear data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border py-3 px-4 max-w-7xl mx-auto border-gray-200 rounded-md flex justify-between w-full sticky z-60 top-5 bg-white dark:bg-[#1c1b22]">
      {/* {Mobile sidebar} */}
      <div className="md:hidden mt-2 ">
        <Sheet>
          <SheetTrigger>
            <Menu className="text-gray-600" />
          </SheetTrigger>
          <SheetContent side="left" className={"z-100 w-70"}>
            <SheetHeader>
              <SheetTitle>
                <div className="flex gap-3 items-center mt-3">
                  <Image
                    src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/twf.png"
                    width={40}
                    height={10}
                    alt="image"
                  />
                  <p className="text-[22px]">
                    the
                    <span className="text-cyan-700 font-bold">water</span>
                    firm
                  </p>
                </div>
              </SheetTitle>
            </SheetHeader>
            {items.map((item, i) => {
              const isActive = pathname === item.url;
              return (
                <Link href={item.url} className="px-5" key={item.title}>
                  <SheetClose asChild>
                    <Button
                      className={`px-6 h-10 mt-1 text-[17px] py-2 w-full ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500 to-[#4cddef] hover:bg-[#4cddef] shadow-lg hover:text-white text-white "
                          : "text-gray-400 bg-white hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      <div className="flex gap-2">
                        <item.icon />
                        <span>{item.title}</span>
                      </div>
                    </Button>
                  </SheetClose>
                </Link>
              );
            })}
          </SheetContent>
        </Sheet>
      </div>

      <div className="w-full flex justify-end">
        {/* {verification} */}
        <DropdownMenu>
          <DropdownMenuTrigger className="bg-amber-500 hover:cursor-pointer text-sm duration-300 transition-all hover:bg-amber-600 rounded-full px-2 md:px-3 lg:h-7 h-8 mt-1.5 text-white hover:text-white">
            <div className="flex gap-2">
              <p className="mt-0.5 hidden md:block">Verification Pending</p>
              <Icon icon="fe:question" width="18" height="24" />
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="px-3 border-gray-200 w-80 mt-5 mr-40">
            <DropdownMenuLabel>
              <div className="flex justify-between">
                <p>Reminder</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-sm hover:bg-white  dark:bg-gray-800">
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  Unlock the full potential of your account by verifying your
                  email address and mobile number! Here’s what you gain.
                </li>
                <li>
                  Flexibility in Login: Choose to sign in effortlessly with
                  either your email ID or mobile number, saying goodbye to
                  remembering usernames.
                </li>
              </ul>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-sm bg-white dark:bg-gray-800"
              onSelect={() => router.push("/user-profile")}
            >
              <Button className="w-full flex justify-center bg-cyan-400 hover:bg-cyan-500 rounded-md">
                Verify
              </Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* {darkMode} */}
        <Fullscreen />
        {/* {darkMode} */}{" "}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className={
                "border-none shadow-none rounded-full cursor-pointer flex justify-center mt-0.5"
              }
            >
              <Icon
                icon="line-md:moon"
                width="29"
                height="29"
                className="text-gray-500"
              />
              <Sun className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className={"z-100"}>
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* {Notification} */}
        <DropdownMenu>
          <DropdownMenuTrigger className="mt-0.5">
            <div className=" h-fit hover:bg-gray-100 dark:hover:bg-gray-800 hover:cursor-pointer mr-2 px-2 py-2 rounded-full text-gray-500 flex items-center">
              <Bell className="text-gray-600 dark:text-gray-300 " size={19} />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="border-gray-200 hover:bg-white  lg:w-90 mt-4 w-[82%] ml-4 lg:mr-30">
            <DropdownMenuLabel>
              <div className="flex justify-between">
                <p className="text-lg mt-1.5">
                  Notifications{" "}
                  <span>
                    <Badge className="h-5 w-8 min-w-5 rounded-full bg-cyan-100 text-cyan-400 px-1 font-mono tabular-nums">
                      {data?.total}
                    </Badge>
                  </span>
                </p>
                {data?.data?.total === 0 || data?.data.length === 0 ? (
                  ""
                ) : (
                  <AlertDialog>
                    <AlertDialogTrigger className="bg-red-400 mt-1 text-sm hover:bg-red-500 hover:cursor-pointer rounded-sm px-3 text-white">
                      CLEAR ALL
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Are you absolutely sure?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently
                          delete your account and remove your data from our
                          servers.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className={"rounded-md"}>
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          className="bg-red-400 mt-1 text-sm hover:bg-red-500 hover:cursor-pointer rounded-md px-4"
                          onClick={() => HandleClearAll()}
                        >
                          CLEAR ALL
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-lg hover:bg-white  bg-white">
              {data?.data?.total === 0 || data?.data.length === 0 ? (
                <div className="h-50 px-5 text-center text-cyan-500 text-sm flex justify-center items-center">
                  Currently, there are no new notifications. We'll keep you
                  posted with exciting updates as soon as they arrive!
                </div>
              ) : (
                <div className="bg-white w-full">
                  {data?.data?.map((item, i) => (
                    <div
                      key={i}
                      className="py-3 w-full border-b border-gray-200 hover:bg-gray-100"
                    >
                      <p className="text-sm ">{item?.title}</p>
                      <p className="rounded-md text-sm text-gray-500 mt-2">
                        {item.description}
                      </p>
                      <p className="text-xs  text-gray-500 mt-1">
                        {" "}
                        {moment(item.createdAt)
                          .zone(0)
                          .format("MMM D, YYYY h:mm A")}
                      </p>
                    </div>
                  ))}
                  <div
                    className="flex justify-center mt-4 mb-2"
                    onClick={() => router.push("/notifications")}
                  >
                    <Button
                      className={
                        "w-full bg-cyan-400 hover:cursor-pointer rounded-md hover:bg-cyan-500 text-center flex justify-center"
                      }
                    >
                      VIEW ALL
                    </Button>
                  </div>
                </div>
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* {profile} */}
        <DropdownMenu>
          <DropdownMenuTrigger className="h-fit px-4 bg-gray-100 py-2 rounded-full text-gray-500 flex items-center hover:cursor-pointer">
            N
          </DropdownMenuTrigger>
          <DropdownMenuContent className="border-gray-200 w-65 mt-4 mr-15">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="">
              <DropdownMenuItem className="text-lg ">
                Refer a Friend
              </DropdownMenuItem>
            </div>
            <div className="" onClick={() => router.push("/user-profile")}>
              <DropdownMenuItem className="text-lg flex">
                <User size={20} />
                My Profile
              </DropdownMenuItem>
            </div>
            <div className="" onClick={() => router.push("/notifications")}>
              <DropdownMenuItem className="text-lg">
                {" "}
                <Mail />
                Notification
              </DropdownMenuItem>
            </div>
            <div onClick={() => handleLogout()}>
              <DropdownMenuItem className="text-lg text-red-600 hover:text-red-500">
                {" "}
                <LogOut className="text-red-500 hover:text-red-500" />
                <p className="text-red-500 hover:text-red-500">Logout</p>
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Header;

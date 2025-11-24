"use client";
import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";
import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/ui/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Menu } from "lucide-react";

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
import { useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTheme } from "next-themes";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import Fullscreen from "@/components/fullScreen";
import { Icon } from "@iconify/react";
import SidebarSmall from "@/components/SidebarSmall";

export default function Layout({ children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const { setTheme } = useTheme();
  const [checked, setChecked] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const apiEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;
  const [screen, setScreen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpoint}/api/v1/tn/consumer/notification?page=1&size=3`,
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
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
      const token = localStorage.getItem("water-firm");

      const response = await axios.delete(
        `${apiEndpoint}/api/v1/acc/profile/logout`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        localStorage.removeItem("water-firm");
        toast.success("Logged out successfully!");
        router.push("/login");
      }
    } catch (err) {
      toast.error("Error Logging Out!...");
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async () => {
    if (title === "" || description === "") {
      toast("Please fill the title and description.");
      return;
    }
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.post(
        `${apiEndpoint}/api/v1/tc/feature`,
        { contact: checked, description: description, title: title },
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Request Sent Successfully!...");
    } catch (err) {
      toast.error("Failed To Send Request");
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-4">
      <div className="flex flex-1">
        <SidebarProvider>
          <Sidebar className={"hidden lg:block"}>
            <AppSidebar />
          </Sidebar>
          {/* <SidebarTrigger /> */}
          <div className="w-full mt-5 mx-auto flex flex-col">
            {/* {Header} */}

            <div className="border py-3 px-4 max-w-7xl mx-auto border-gray-200 rounded-md flex justify-between w-full">
              <div
                className="md:hidden mt-2"
                onClick={() => setModalOpen(true)}
              >
                <Menu size={22} className="text-gray-600" />
              </div>

              {/* {Mobile sidebar} */}
              <div className="md:hidden block">
                <SidebarSmall
                  modalOpen={modalOpen}
                  setModalOpen={setModalOpen}
                />
              </div>

              <div className="w-full flex  justify-end sticky z-60 top-5 bg-white dark:bg-[#1c1b22]">
                {/* {verification} */}
                <DropdownMenu>
                  <DropdownMenuTrigger className="bg-amber-500 hover:cursor-pointer text-sm hover:bg-amber-600 rounded-full px-2 md:px-3 h-7 mt-1.5 text-white hover:text-white">
                    <div className="flex gap-2">
                      <p className="mt-0.5 hidden md:block">
                        Verification Pending
                      </p>
                      <Icon
                        icon="stash:question-solid"
                        width="24"
                        height="24"
                      />
                    </div>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent className="border-gray-200 w-100 mt-4 mr-40">
                    <DropdownMenuLabel>
                      <div className="flex justify-between">
                        <p>Reminder</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-sm bg-white  dark:bg-gray-800">
                      <ul className="list-disc pl-4 space-y-1">
                        <li>
                          Unlock the full potential of your account by verifying
                          your email address and mobile number! Here’s what you
                          gain.
                        </li>
                        <li>
                          Flexibility in Login: Choose to sign in effortlessly
                          with either your email ID or mobile number, saying
                          goodbye to remembering usernames.
                        </li>
                      </ul>
                    </DropdownMenuItem>
                    <div
                      className="flex justify-center mt-2 mb-2"
                      onClick={() => router.push("/user-profile")}
                    >
                      <Button>Verify</Button>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Fullscreen />
                {/* {darkMode} */}{" "}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      className={
                        "border-none shadow-none rounded-full cursor-pointer mt-0.5"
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
                      <Bell
                        className="text-gray-600 dark:text-gray-300 "
                        size={19}
                      />
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="border-gray-200 w-100 mt-4 mr-40">
                    <DropdownMenuLabel>
                      <div className="flex justify-between">
                        <p className="">
                          Notifications{" "}
                          <span className="text-blue-500">{data?.total}</span>
                        </p>
                        <Button className="bg-red-600 hover:bg-red-700">
                          CLEAR ALL
                        </Button>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-lg bg-white">
                      <div className="bg-white">
                        {data?.data?.map((item, i) => (
                          <div
                            key={i}
                            className="mt-5 px-5 border-b border-gray-200 py-1 hover:bg-gray-100"
                          >
                            <p>{item?.title}</p>
                            <p>
                              {" "}
                              {new Date(item.createdAt).toLocaleString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                  hour: "numeric",
                                  minute: "2-digit",
                                  hour12: true,
                                }
                              )}
                            </p>
                            <p className="rounded-md p-2">{item.description}</p>
                          </div>
                        ))}
                        <div
                          className="flex justify-center mt-2 mb-2"
                          onClick={() => router.push("/notifications")}
                        >
                          <Button>VIEW ALL</Button>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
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
                    <div
                      className=""
                      onClick={() => router.push("/user-profile")}
                    >
                      <DropdownMenuItem className="text-lg flex">
                        <User size={20} />
                        My Profile
                      </DropdownMenuItem>
                    </div>
                    <div
                      className=""
                      onClick={() => router.push("/notifications")}
                    >
                      <DropdownMenuItem className="text-lg">
                        {" "}
                        <Mail />
                        Notification
                      </DropdownMenuItem>
                    </div>
                    <div onClick={() => handleLogout()}>
                      <DropdownMenuItem className="text-lg text-red-600">
                        {" "}
                        <LogOut className="text-red-500" />
                        Logout
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {children}

            {/* {footer} */}
            <div className="mt-auto mb-5 flex justify-between w-full max-w-7xl mx-auto pt-10">
              <p>© 2025, Made with ❤️ by thewaterfirm®</p>
              <div>
                {" "}
                <Dialog>
                  <form>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="bg-cyan-500 hidden md:block text-white rounded-2xl hover:bg-cyan-600 hover:text-white"
                      >
                        Request a Feature
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[525px]">
                      <DialogHeader>
                        <DialogTitle>Request a Feature</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4">
                        <div className="grid gap-3">
                          <Input
                            placeholder="What feature do you want us add ?"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                          />
                        </div>
                        <div className="grid gap-3">
                          <Textarea
                            placeholder="Could you explain it in more detail ?"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                          />
                        </div>
                        <div className="flex items-center gap-3">
                          <Checkbox
                            id="terms"
                            checked={checked}
                            onCheckedChange={setChecked}
                          />
                          <Label htmlFor="terms">
                            Could we reach out to you if required to discuss
                            further ?
                          </Label>
                        </div>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button
                          type="submit"
                          onClick={() => handleRequest()}
                          disabled={title === "" || description === ""}
                          className="bg-cyan-500 hover:bg-cyan-600 "
                        >
                          Request
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </form>
                </Dialog>
              </div>
            </div>
          </div>{" "}
        </SidebarProvider>
      </div>
    </div>
  );
}

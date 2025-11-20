"use client";
import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";
import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/ui/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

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

export default function layout({ children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const { setTheme } = useTheme();
  const [checked, setChecked] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const apiEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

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
    <div className="w-full h-full">
      <div className="flex w-full h-full">
        <SidebarProvider>
          <Sidebar>
            <AppSidebar />
          </Sidebar>
          <SidebarTrigger />
          <div className="w-full lg:w-[78%] mt-5 mx-auto">
            {/* {Header} */}
            <div className="border max-w-7xl mx-auto border-gray-200 rounded-md mb-5 w-full py-3 px-4 flex gap-1 justify-end sticky z-50 top-5 bg-white">
              {/* {verification} */}
              <DropdownMenu>
                <DropdownMenuTrigger className="bg-amber-500 hover:bg-amber-600 rounded-3xl px-4 py-1 text-white hover:text-white">
                  Verification Pending
                </DropdownMenuTrigger>

                <DropdownMenuContent className="border-gray-200 w-100 mt-4 mr-40">
                  <DropdownMenuLabel>
                    <div className="flex justify-between">
                      <p>Reminder</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-sm bg-white">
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
              {/* <Badge
                variant="default | outline | secondary | destructive"
                className="bg-[#ff9f43] h-8 mt-1 text-white text-sm px-4"
              >
                Verification Pending
                <CircleQuestionMark />
              </Badge> */}
              <div className="hover:bg-gray-100 hover:cursor-pointer px-2 rounded-full">
                <div className="border hover:bg-gray-100 h-fit mt-2 px-1 py-1 rounded-lg flex items-center">
                  <Maximize2 size={17} />
                </div>
              </div>
              {/* {darkMode} */}{" "}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 border-none transition-all dark:scale-0 dark:-rotate-90" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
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
                <DropdownMenuTrigger className="">
                  <div className=" h-fit hover:bg-gray-100 hover:cursor-pointer px-2 py-2 rounded-full text-gray-500 flex items-center">
                    <Bell className="text-gray-500" />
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
                            {new Date(item.createdAt).toLocaleString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                              hour12: true,
                            })}
                          </p>
                          <p className="rounded-md p-2">{item.description}</p>
                        </div>
                      ))}
                      <div
                        className="flex justify-center mt-2 mb-2"
                        onClick={() => router.push("/notifications")}
                      >
                        <Button>ViIEW ALL</Button>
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

            {children}

            {/* {footer} */}
            <div className="mt-10 mb-5 flex justify-between">
              <p>© 2025, Made with ❤️ by thewaterfirm®</p>
              <div>
                {" "}
                <Dialog>
                  <form>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="bg-cyan-500 text-white rounded-2xl hover:bg-cyan-600 hover:text-white"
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
                        {/* {title === ""|| description === "" ? "" : "" } */}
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

"use client";

import { Sidebar } from "@/components/ui/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import Header from "@/pages/Header";

export default function Layout({ children }) {
  const [data, setData] = useState(null);
  const [checked, setChecked] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const apiEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpoint}/api/v1/tn/consumer/notification?page=1&size=3`,
          {
            headers: {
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
    <div className="min-h-screen flex flex-col px-5">
      <div className="flex flex-col w-full flex-1">
        <SidebarProvider>
          <Sidebar
            collapsed={collapsed}
            className={`hidden lg:block  ${collapsed ? "w-20" : "w-64"}`}
          >
            <AppSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
          </Sidebar>
          {/* <SidebarTrigger /> */}
          <div
            className={`w-full mt-5 mx-auto flex flex-col  ${
              collapsed ? " ml-21 " : ""
            } transition-all duration-300`}
          >
            {/* {Header} */}
            <div className="sticky z-60 top-5">
              <Header />
            </div>

            {/* {mainContent} */}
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
                        <Input
                          placeholder="What feature do you want us add ?"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                        />
                        <Textarea
                          placeholder="Could you explain it in more detail ?"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        />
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
                          <Button variant="outline" className={"rounded-md"}>
                            Cancel
                          </Button>
                        </DialogClose>
                        <Button
                          type="submit"
                          onClick={() => handleRequest()}
                          disabled={title === "" || description === ""}
                          className="bg-cyan-500 hover:bg-cyan-600 rounded-md"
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

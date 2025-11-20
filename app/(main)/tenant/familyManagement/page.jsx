"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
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
import { MoreHorizontalIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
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

const familyCenter = () => {
  const [size, setSize] = useState(5);
  const [tenantData, setData] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  console.log(formData, "data");

  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.get(
        `${apiEndpointTC}/api/v1/acc/tanent?page=1&size=${size}`,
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
      toast.error("Failed to fetch data");
    }
  };
  useEffect(() => {
    fetchData();
  }, [size]);

  const handleAddProfile = async () => {
    if (
      formData.firstName === "" ||
      formData.lastName === "" ||
      formData.email === "" ||
      formData.contact === ""
    ) {
      toast.error("Fill all the field");
      return;
    }
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.post(
        `${apiEndpointTC}/api/v1/acc/tanent`,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNo: formData.contact,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchData();
      toast.success("Added Profile Successfully!...");
    } catch (err) {
      toast.error("Failed to fetch data");
    }
  };

  const handleDeleteProfile = async (id) => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.delete(
        `${apiEndpointTC}/api/v1/acc/tanent?userId=${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchData();
      toast.success("Profile Deleted Successfully!...");
    } catch (err) {
      toast.error("Failed to delete data");
    }
  };

  const handleResetProfile = async (id) => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.delete(
        `${apiEndpointTC}/api/v1/acc/consumer/reset?userId=${id}&role=2&flag=0`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchData();
      toast.success("Profile Reset Successfully!...");
    } catch (err) {
      toast.error("Failed to Reset data");
    }
  };

  return (
    <div>
      <div>
        {" "}
        <Label
          htmlFor="terms"
          className={"bg-cyan-100 font-bold text-cyan-500 rounded-md py-5 px-4"}
        >
          In this section, you can add family members, view their information,
          reset passwords and manage their accounts.
        </Label>
        <div className="flex justify-between mt-5">
          <p>Family Center</p>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className={
                  "bg-cyan-500 text-white hover:bg-cyan-600 hover:text-white"
                }
              >
                + ADD MEMBER
              </Button>
            </SheetTrigger>
            <SheetContent side="top">
              <SheetHeader>
                <SheetTitle>Add Family Member</SheetTitle>
              </SheetHeader>
              <div className="grid grid-cols-2 auto-rows-min gap-6 px-4">
                <div className="grid gap-3">
                  <Input
                    placeholder="First Name *"
                    onChange={(e) => handleChange("firstName", e.target.value)}
                  />
                </div>
                <div className="grid gap-3">
                  <Input
                    placeholder="Last Name *"
                    onChange={(e) => handleChange("lastName", e.target.value)}
                  />
                </div>
                <div className="grid gap-3">
                  <Input
                    placeholder="Email *"
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </div>
                <div className="grid gap-3">
                  <Input
                    placeholder="Contact *"
                    onChange={(e) => handleChange("contact", e.target.value)}
                  />
                </div>
              </div>
              <SheetFooter>
                <div className={"flex justify-end gap-5"}>
                  <Button type="submit" onClick={() => handleAddProfile()}>
                    Submit
                  </Button>
                  <SheetClose asChild>
                    <Button variant="outline">Close</Button>
                  </SheetClose>
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
        {/* {family Box} */}
        <div className="grid grid-cols-3 gap-5 mt-5">
          {tenantData?.data?.map((item, i) => (
            <div
              key={i}
              className="border border-gray-300 rounded-md py-3 px-5"
            >
              <div className="text-right">
                {item.primary ? (
                  <Badge
                    variant="secondary"
                    className="bg-cyan-500 text-white dark:bg-cyan-600"
                  >
                    Family Admin
                  </Badge>
                ) : (
                  <div>
                    <DropdownMenu modal={false}>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          aria-label="Open menu"
                          size="icon-sm"
                        >
                          <MoreHorizontalIcon />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-40" align="end">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Copy</DropdownMenuItem>
                          <DropdownMenuItem>Deactivate</DropdownMenuItem>
                          <DropdownMenuItem>Reset</DropdownMenuItem>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                className={"border-none"}
                              >
                                Delete
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will
                                  permanently delete your account and remove
                                  your data from our servers.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteProfile(item.id)}
                                  className={
                                    "bg-red-500 hover:bg-red-600 text-white"
                                  }
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )}
              </div>
              <div className="flex gap-5 mt-2">
                <p className="bg-gray-100 rounded-full px-8 py-6 w-fit">
                  {item.name[0]}
                </p>
                <div>
                  <div className="flex gap-2">
                    <p>{item.firstName}</p>
                    <p>{item.lastName}</p>
                  </div>
                  <p>{item.name}</p>
                </div>
              </div>
              <div className="text-sm text-gray-500 mt-3">
                <div className="flex gap-2">
                  <p>{item.email}</p>
                  <div>
                    {item.emailVerified ? (
                      <Tooltip>
                        <TooltipTrigger>
                          {" "}
                          <img
                            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjMDBmZjMyIiBkPSJNMTIgMkM2LjUgMiAyIDYuNSAyIDEyczQuNSAxMCAxMCAxMHMxMC00LjUgMTAtMTBTMTcuNSAyIDEyIDJtLTIgMTVsLTUtNWwxLjQxLTEuNDFMMTAgMTQuMTdsNy41OS03LjU5TDE5IDh6Ii8+PC9zdmc+"
                            className="w-4"
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Email Verified</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <p>{item.phoneNo}</p>
                <p>
                  Password:{" "}
                  {item.password === "" ? (
                    <Badge variant="destructive">Locked</Badge>
                  ) : (
                    item.password
                  )}
                </p>
                <p>
                  Last Updated at:{" "}
                  {new Date(item.updatedAt).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default familyCenter;

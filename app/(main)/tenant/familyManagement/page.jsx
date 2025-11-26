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
import { MoreVerticalIcon, Phone } from "lucide-react";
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
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Icon } from "@iconify/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";

const FamilyCenter = () => {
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

  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const fetchData = () => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = axios
        .get(`${apiEndpointTC}/api/v1/acc/tanent?page=1&size=${size}`, {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setData(res.data);
        });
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

      const response = await axios.get(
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

  const handleDeactivateProfile = async (id, act) => {
    try {
      const token = localStorage.getItem("water-firm");
      const activeItem = !act;
      const response = await axios.put(
        `${apiEndpointTC}/api/v1/acc/tanent/consumer/toggle`,
        { active: activeItem, id: id },
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchData();
      activeItem
        ? toast.success("Profile Activated Successfully!...")
        : toast.success("Profile Deactivated Successfully!...");
    } catch (err) {
      toast.error("Failed to Deactivate data");
    }
  };

  const handleUpdateProfile = async (id) => {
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
      const payload = {
        id: id,
        email: formData.email,
        name: "T_fHcwv8",
        password: "Pass@1234",
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNo: formData.contact,
        gender: "",
        dob: "2025-11-22T06:47:32.483021Z",
        roleInt: 2,
        role: "user",
        active: true,
        emailVerified: false,
        mobileVerified: false,
        mfa: null,
        primary: false,
        address: "",
        createdAt: "2025-11-22T12:17:32.483106Z",
        updatedAt: "2025-11-22T12:17:32.483106Z",
        accSuspended: false,
        flatNo: "",
        floorNo: "",
        passwordUpdatedAt: "0001-01-01T00:00:00Z",
        autoGenerate: true,
        current: false,
        familyParticipants: 0,
        imageId: 0,
        url: "https://pst-dev.objectstore.e2enetworks.net/building/logo/fd21b66e-41f4-4d99-ac3e-5890c804cd81.png",
        enableFamilyCount: false,
        tankerLogAccess: false,
        projectOnboardAt: "0001-01-01T00:00:00Z",
        gst: "",
      };

      const response = await axios.put(
        `${apiEndpointTC}/api/v1/acc/tanent`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchData();
      toast.success("Profile Updated Successfully!...");
    } catch (err) {
      toast.error("Failed to update data");
    }
  };

  const handleEditButton = (item) => {
    setFormData({
      firstName: item.firstName,
      lastName: item.lastName,
      email: item.email,
      contact: item.phoneNo,
    });
  };

  return (
    <div className="mt-6">
      <div>
        {" "}
        {/* <Label
          htmlFor="terms"
          className={
            "bg-cyan-100 dark:bg-[#1a3952] text-cyan-400 rounded-md py-5 px-4  max-w-7xl mx-auto"
          }
        >
          In this section, you can add family members, view their information,
          reset passwords and manage their accounts.
        </Label> */}
        <Alert
          className={
            "bg-cyan-100 dark:bg-[#1a3952] text-cyan-400 rounded-sm py-4 border-none px-4  max-w-7xl mx-auto"
          }
        >
          <AlertCircleIcon />
          <AlertTitle className={"text-[16px]"}>
            {" "}
            In this section, you can add family members, view their information,
            reset passwords and manage their accounts.
          </AlertTitle>
        </Alert>
        <div className="flex justify-between mt-5 max-w-7xl mx-auto">
          <p className="text-xl">Family Center</p>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className={
                  "bg-cyan-400 rounded-md text-white hover:bg-cyan-500 hover:cursor-pointer hover:text-white"
                }
              >
                + ADD MEMBER
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className={"z-100"}>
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
                  <SheetClose asChild>
                    <Button
                      type="submit"
                      className={`bg-cyan-500 rounded-md hover:bg-cyan-600 ${
                        formData.firstName === "" ||
                        formData.lastName === "" ||
                        formData.email === "" ||
                        formData.contact === ""
                          ? "bg-gray-100 text-gray-500 hover:bg-gray-100"
                          : ""
                      }`}
                      onClick={() => handleAddProfile()}
                      disabled={
                        formData.firstName === "" ||
                        formData.lastName === "" ||
                        formData.email === "" ||
                        formData.contact === ""
                      }
                    >
                      Submit
                    </Button>
                  </SheetClose>

                  <SheetClose asChild>
                    <Button variant="outline" className={"rounded-md"}>
                      Close
                    </Button>
                  </SheetClose>
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
        {/* {cards} */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5  max-w-7xl mx-auto">
          {tenantData?.data?.map((item, i) => (
            <Card
              key={i}
              className={
                "w-full p-0 pt-2 border rounded-md shadow-none border-gray-200 relative"
              }
            >
              <CardHeader className={"p-0 pt-2"}>
                <div className="text-right">
                  {item.primary ? (
                    <div className="px-4 absolute right-2 z-100">
                      <Badge
                        variant="default"
                        className="bg-cyan-400 text-white dark:bg-cyan-500"
                      >
                        Family Admin
                      </Badge>
                    </div>
                  ) : (
                    <div>
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                          {/* <Button
                            variant="outline"
                            className={
                              "border-none cursor-pointer shadow-none rounded-full px-0 rotate-90"
                            }
                          >
                            <MoreHorizontalIcon className="text-gray-400" />
                          </Button> */}
                          <div className="absolute right-2 z-100 px-1 py-1 hover:bg-gray-100 rounded-full hover:cursor-pointer">
                            <MoreVerticalIcon className="text-gray-400 hover:cursor-pointer" />
                          </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          className="w-40 border-gray-200"
                          align="end"
                        >
                          <DropdownMenuGroup>
                            <Sheet>
                              <SheetTrigger
                                className={
                                  "hover:bg-gray-100 pl-4 dark:hover:bg-gray-800 text-sm w-full pr-28 py-2 rounded-md"
                                }
                                onClick={() => handleEditButton(item)}
                              >
                                Edit
                              </SheetTrigger>
                              <SheetContent side="top" className={"z-100"}>
                                <SheetHeader>
                                  <SheetTitle>
                                    Update Family Member Info
                                  </SheetTitle>
                                </SheetHeader>
                                <div className="grid grid-cols-2 auto-rows-min gap-6 px-4">
                                  <div className="grid gap-3">
                                    <Input
                                      placeholder="First Name *"
                                      value={formData.firstName}
                                      onChange={(e) =>
                                        handleChange(
                                          "firstName",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </div>
                                  <div className="grid gap-3">
                                    <Input
                                      value={formData.lastName}
                                      placeholder="Last Name *"
                                      onChange={(e) =>
                                        handleChange("lastName", e.target.value)
                                      }
                                    />
                                  </div>
                                  <div className="grid gap-3">
                                    <Input
                                      value={formData.email}
                                      placeholder="Email *"
                                      onChange={(e) =>
                                        handleChange("email", e.target.value)
                                      }
                                    />
                                  </div>
                                  <div className="grid gap-3">
                                    <Input
                                      value={formData.contact}
                                      placeholder="Contact *"
                                      onChange={(e) =>
                                        handleChange("contact", e.target.value)
                                      }
                                    />
                                  </div>
                                </div>
                                <SheetFooter>
                                  <div className={"flex justify-end gap-5"}>
                                    <SheetClose asChild>
                                      <Button
                                        type="submit"
                                        className={`bg-cyan-500 rounded-md hover:bg-cyan-600 ${
                                          formData.firstName === "" ||
                                          formData.lastName === "" ||
                                          formData.email === "" ||
                                          formData.contact === ""
                                            ? "bg-gray-100 text-gray-500 hover:bg-gray-100"
                                            : ""
                                        }`}
                                        onClick={() =>
                                          handleUpdateProfile(item.id)
                                        }
                                        disabled={
                                          formData.firstName === "" ||
                                          formData.lastName === "" ||
                                          formData.email === "" ||
                                          formData.contact === ""
                                        }
                                      >
                                        Update
                                      </Button>
                                    </SheetClose>

                                    <SheetClose asChild>
                                      <Button
                                        variant="outline"
                                        className={"rounded-md"}
                                      >
                                        Close
                                      </Button>
                                    </SheetClose>
                                  </div>
                                </SheetFooter>
                              </SheetContent>
                            </Sheet>

                            {/* {copy} */}
                            <DropdownMenuItem
                              onClick={() => {
                                navigator.clipboard.writeText(
                                  `Username: ${item.name} Email: ${item.email} PhoneNo: ${item.phoneNo} Password: ${item.password}`
                                );
                                toast.success("Data Copied");
                              }}
                              className={
                                "dark:hover:bg-gray-800 hover:bg-gray-100 pl-4"
                              }
                            >
                              Copy
                            </DropdownMenuItem>

                            {/* {deactivate} */}
                            <DropdownMenuItem asChild>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    className={`w-full rounded-md  ${
                                      item.active ? "pr-20" : "pr-24"
                                    }`}
                                  >
                                    {item.active ? "Deactivate" : "Activate"}
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>
                                      Confirmation
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Would you like to deactivate the account ?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel className={"rounded-md"}>
                                      Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() =>
                                        handleDeactivateProfile(
                                          item.id,
                                          item.active
                                        )
                                      }
                                      className={`text-white rounded-md hover:text-white ${
                                        item.active
                                          ? "bg-red-500  hover:bg-red-600"
                                          : " bg-green-500 hover:bg-green-600"
                                      }`}
                                    >
                                      {item.active ? "Deactivate" : "Activate"}
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </DropdownMenuItem>
                            {/* {reset} */}
                            <DropdownMenuItem asChild>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    className={
                                      "w-full pr-28 text-red-400  hover:text-red-500 rounded-md"
                                    }
                                  >
                                    Reset
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>
                                      Confirmation
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Would you like to reset the account ?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel className={"rounded-md"}>
                                      Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() =>
                                        handleResetProfile(item.id)
                                      }
                                      className={
                                        "bg-red-500 rounded-md text-white hover:bg-red-600 hover:text-white"
                                      }
                                    >
                                      Reset
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </DropdownMenuItem>
                            {/* {delete} */}
                            <DropdownMenuItem asChild>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="none"
                                    className={
                                      "border-none w-full dark:hover:bg-gray-800 hover:bg-gray-100 pr-27 text-red-400 hover:text-red-500 rounded-md"
                                    }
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
                                    <AlertDialogCancel className={"rounded-md"}>
                                      Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() =>
                                        handleDeleteProfile(item.id)
                                      }
                                      className={
                                        "bg-red-500 rounded-md hover:bg-red-600 text-white"
                                      }
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  )}
                </div>
                <div className="flex gap-5 px-5 mt-3 relative">
                  <Avatar className="w-20 h-20">
                    <AvatarImage
                      src={item.url}
                      className="w-20 h-20 object-cover rounded-full"
                    />
                    <AvatarFallback>{item.firstName[0]}</AvatarFallback>
                  </Avatar>

                  {item.active ? (
                    <div className="w-4 h-4 absolute bottom-1 left-20 rounded-full bg-green-500"></div>
                  ) : (
                    <div className="w-4 h-4 absolute bottom-1 left-20 rounded-full bg-red-500"></div>
                  )}

                  <div>
                    <div className="flex text-xl gap-2 mt-4">
                      <p>{item.firstName}</p>
                      <p>{item.lastName}</p>
                    </div>
                    <p className="text-sm text-gray-500">{item.name}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-500 space-y-2">
                  <div className="flex gap-2">
                    <Icon
                      icon="material-symbols-light:mail-outline"
                      width="18"
                      height="18"
                    />
                    <p className="text-[13px]">{item.email || "---"}</p>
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
                  <div className="flex gap-2">
                    <Icon icon="line-md:phone-call" width="18" height="18" />
                    <p className="text-[13px]">{item.phoneNo || "---"}</p>
                  </div>
                  <p className="text-[13px]">
                    Password:{" "}
                    {item.password === "" ? (
                      <Badge variant="destructive" className={"bg-red-400"}>
                        Locked
                      </Badge>
                    ) : (
                      item.password
                    )}
                  </p>
                  <p className="text-[13px]">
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
              </CardContent>
              <CardFooter></CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FamilyCenter;

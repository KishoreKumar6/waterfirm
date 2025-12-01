"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { MoreVerticalIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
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
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import moment from "moment";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Icon } from "@iconify/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { TOKEN_KEY, getHeaders, PUBLIC_ENDPOINT } from "@/utils/constants";
import FamilyCard from "./FamilyCard";

const Family = () => {
  const [size, setSize] = useState(5);
  const [loading, setLoading] = useState(false);
  const [familyData, setData] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNo: "",
  });

  console.log(formData, "data");

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const fetchData = () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = axios
        .get(`${PUBLIC_ENDPOINT}/api/v1/acc/tanent?page=1&size=${size}`, {
          headers: getHeaders(token),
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
    setLoading(true);
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phoneNo
    ) {
      toast.error("Fill all the field");
      setLoading(false);
      return;
    }
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const response = await axios.post(
        `${PUBLIC_ENDPOINT}/api/v1/acc/tanent`,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNo: formData.phoneNo,
        },
        {
          headers: getHeaders(token),
        }
      );
      fetchData();
      toast.success("Added Profile Successfully!...");
    } catch (err) {
      toast.error("Failed to add member");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProfile = async (id) => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.delete(
        `${PUBLIC_ENDPOINT}/api/v1/acc/tanent?userId=${id}`,
        {
          headers: getHeaders(token),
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
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.get(
        `${PUBLIC_ENDPOINT}/api/v1/acc/consumer/reset?userId=${id}&role=2&flag=0`,
        {
          headers: getHeaders(token),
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
      const token = localStorage.getItem(TOKEN_KEY);
      const activeItem = !act;
      const response = await axios.put(
        `${PUBLIC_ENDPOINT}/api/v1/acc/tanent/consumer/toggle`,
        { active: activeItem, id: id },
        {
          headers: getHeaders(token),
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

  const handleUpdateProfile = async (item) => {
    setLoading(true);
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phoneNo
    ) {
      toast.error("Fill all the field");
      setLoading(false);
      return;
    }
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const response = await axios.put(
        `${PUBLIC_ENDPOINT}/api/v1/acc/tanent`,
        formData,
        {
          headers: getHeaders(token),
        }
      );
      fetchData();
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNo: "",
      });
      toast.success("Profile Updated Successfully!...");
    } catch (err) {
      toast.error("Failed to update data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditButton = (item) => {
    setFormData(item);
  };

  return (
    <div className="mt-6">
      <div>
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
                  "bg-cyan-400 rounded-md text-white hover:bg-cyan-500 hover:cursor-pointer hover:text-white dark:bg-cyan-400 dark:hover:bg-cyan-500"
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
                <Input
                  placeholder="First Name *"
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  className={"py-4"}
                />
                <Input
                  placeholder="Last Name *"
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  className={"py-4"}
                />
                <Input
                  placeholder="Email *"
                  onChange={(e) => handleChange("email", e.target.value)}
                  className={"py-4"}
                />
                <Input
                  placeholder="Contact *"
                  onChange={(e) => handleChange("phoneNo", e.target.value)}
                  className={"py-4"}
                />
              </div>
              <SheetFooter>
                <div className={"flex justify-end gap-5"}>
                  <SheetClose asChild>
                    <Button
                      type="submit"
                      className={`bg-cyan-500 rounded-md hover:bg-cyan-600 ${
                        !formData.firstName ||
                        !formData.lastName ||
                        !formData.email ||
                        !formData.phoneNo
                          ? "bg-gray-100 text-gray-500 hover:bg-gray-100"
                          : ""
                      }`}
                      onClick={() => handleAddProfile()}
                      disabled={
                        !formData.firstName ||
                        !formData.lastName ||
                        !formData.email ||
                        !formData.phoneNo ||
                        loading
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
          {familyData?.data?.map((item, i) => (
            <Card
              key={i}
              className={
                "w-full p-0 pt-2 border rounded-md shadow-none border-gray-200 relative dark:bg-[#1f1d36] dark:border-gray-700"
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
                          <div className="absolute right-2 z-100 px-1 py-1 dark:hover:bg-gray-700 hover:bg-gray-100 rounded-full hover:cursor-pointer">
                            <MoreVerticalIcon className="text-gray-400 hover:cursor-pointer" />
                          </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          className="w-40 border-gray-200 dark:border-gray-700"
                          align="end"
                        >
                          <FamilyCard
                            formData={formData}
                            item={item}
                            handleEditButton={handleEditButton}
                            handleDeactivateProfile={handleDeactivateProfile}
                            handleChange={handleChange}
                            handleDeleteProfile={handleDeleteProfile}
                            handleUpdateProfile={handleUpdateProfile}
                            handleResetProfile={handleResetProfile}
                            loading={loading}
                          />
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  )}
                </div>
                <div className="flex gap-5 px-5 mt-3 relative">
                  <Avatar className="w-20 h-20 dark:bg-[#4a5072]">
                    <AvatarImage
                      src={item.url}
                      className="w-20 h-20 object-cover rounded-full "
                    />
                    <AvatarFallback>{item.firstName[0]}</AvatarFallback>
                  </Avatar>

                  {item.active ? (
                    <div className="w-4 h-4 absolute bottom-1 left-20 rounded-full bg-green-500"></div>
                  ) : (
                    <div className="w-4 h-4 absolute bottom-1 left-20 rounded-full bg-red-500"></div>
                  )}

                  <div>
                    <div className="flex text-xl gap-2 flex-wrap mt-4">
                      <p>{item.firstName}</p>
                      <p>{item.lastName}</p>
                    </div>
                    <p className="text-sm text-gray-500">{item.name}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm dark:text-gray-400 text-gray-500 space-y-2">
                  <div className="flex gap-2">
                    <Icon
                      icon="material-symbols-light:mail-outline"
                      width="18"
                      height="18"
                    />
                    <p className="text-[13px] dark:text-gray-400">
                      {item.email || "---"}
                    </p>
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
                    {!item.password ? (
                      <Badge variant="destructive" className={"bg-red-400"}>
                        Locked
                      </Badge>
                    ) : (
                      item.password
                    )}
                  </p>
                  <p className="text-[13px]">
                    Last Updated at:{" "}
                    {moment(item.updatedAt)
                      .zone(0)
                      .format("MMM D, YYYY h:mm A")}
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

export default Family;

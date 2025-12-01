"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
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
import { SquarePen } from "lucide-react";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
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
import { Copy, ToggleLeft, RotateCcw, Trash2 } from "lucide-react";

const FamilyCard = ({
  formData,
  item,
  handleEditButton,
  handleDeactivateProfile,
  handleChange,
  handleDeleteProfile,
  handleUpdateProfile,
  handleResetProfile,
  loading,
}) => {
  return (
    <DropdownMenuGroup className={"dark:border-gray-700"}>
      {/* {Edit} */}
      <Sheet>
        <SheetTrigger
          className={
            "hover:bg-cyan-50 hover:text-cyan-500 pl-3 hover:cursor-pointer dark:hover:bg-gray-800 text-sm w-full pr-28 py-2 text-gray-600 rounded-md dark:text-gray-300"
          }
          onClick={() => handleEditButton(item)}
        >
          <SquarePen size={18} />
          <p className="absolute top-2.5 right-21 text-[17px]">Edit</p>
        </SheetTrigger>
        <SheetContent side="top" className={"z-100"}>
          <SheetHeader>
            <SheetTitle>Update Family Member Info</SheetTitle>
          </SheetHeader>
          <div className="grid grid-cols-2 auto-rows-min gap-6 px-4">
            <Input
              placeholder="First Name *"
              value={formData.firstName}
              className={"py-4"}
              onChange={(e) => handleChange("firstName", e.target.value)}
            />
            <Input
              value={formData.lastName}
              placeholder="Last Name *"
              className={"py-4"}
              onChange={(e) => handleChange("lastName", e.target.value)}
            />
            <Input
              value={formData.email}
              placeholder="Email *"
              className={"py-4"}
              onChange={(e) => handleChange("email", e.target.value)}
            />
            <Input
              value={formData.phoneNo}
              placeholder="Contact *"
              className={"py-4"}
              onChange={(e) => handleChange("phoneNo", e.target.value)}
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
                  onClick={() => handleUpdateProfile(item)}
                  disabled={
                    !formData.firstName ||
                    !formData.lastName ||
                    !formData.email ||
                    !formData.phoneNo ||
                    loading
                  }
                >
                  Update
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

      {/* {copy} */}
      <DropdownMenuItem
        onClick={() => {
          navigator.clipboard.writeText(
            `Username: ${item.name} Email: ${item.email} PhoneNo: ${item.phoneNo} Password: ${item.password}`
          );
          toast.success("Data Copied");
        }}
        className={
          " dark:hover:bg-gray-800 hover:cursor-pointer dark:text-gray-300 text-gray-600 hover:bg-cyan-50 hover:text-cyan-500 pl-3"
        }
      >
        <div className=" hover:text-cyan-500 hover:cursor-pointer dark:hover:bg-[#1f1d36] hover:bg-cyan-50">
          <Copy size={20} className="text-black dark:text-gray-300" />
          <p className="absolute top-0.5 right-17.5 text-[17px]">Copy</p>
        </div>
      </DropdownMenuItem>

      {/* {deactivate} */}
      <DropdownMenuItem asChild>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              className={`w-full hover:text-cyan-500 text-gray-600 hover:bg-cyan-50 hover:cursor-pointer dark:text-gray-300 rounded-md  ${
                item.active ? "pr-20" : "pr-24"
              }`}
            >
              <ToggleLeft />
              <p className="text-[16px]">
                {item.active ? "Deactivate" : "Activate"}
              </p>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmation</AlertDialogTitle>
              <AlertDialogDescription>
                Would you like to deactivate the account ?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className={"rounded-md"}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => handleDeactivateProfile(item.id, item.active)}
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
                "w-full pr-28 text-red-400 hover:cursor-pointer hover:bg-red-50 hover:text-red-500 rounded-md"
              }
            >
              <RotateCcw />
              <p className="text-[16px]">Reset</p>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmation</AlertDialogTitle>
              <AlertDialogDescription>
                Would you like to reset the account ?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className={"rounded-md"}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => handleResetProfile(item.id)}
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
                "border-none w-full dark:hover:bg-gray-800 hover:bg-red-50 hover:cursor-pointer pr-27 text-red-400 hover:text-red-500 rounded-md"
              }
            >
              <Trash2 />
              <p className="text-[16px]">Delete</p>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                account and remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className={"rounded-md"}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => handleDeleteProfile(item.id)}
                className={"bg-red-500 rounded-md hover:bg-red-600 text-white"}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DropdownMenuItem>
    </DropdownMenuGroup>
  );
};

export default FamilyCard;

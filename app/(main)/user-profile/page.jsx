"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import moment from "moment";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { FloatingInput, FloatingLabel } from "@/components/floatingLabel";
import { ChevronLeft, ChevronRight, LockKeyhole } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import Profile from "@/pages/Profile";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2, BriefcaseBusiness, CircleUser } from "lucide-react";
import { TOKEN_KEY, getHeaders } from "@/utils/constants";

const userProfile = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [otpStep, setOtpStep] = useState(false);
  const [uniqueId, setUniqueId] = useState(null);
  const router = useRouter();
  const [size, setSize] = useState(5);
  const [table, setTable] = useState(null);
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    authPassword: "",
    otp: "",
  });
  console.log(formData, "inp");

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const fetchData = async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.get(
        "https://twfroute.perisync.work/api/v1/acc/profile",
        {
          headers: getHeaders(token),
        }
      );
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New password does not match the confirm password");
      return;
    }

    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const payload = {
        oldPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      };

      const response = await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/resetPassword",
        payload,
        {
          headers: getHeaders(token),
        }
      );

      setFormData("");
      toast.success("Password Updated successful!");
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.delete(
        `https://twfroute.perisync.work/api/v1/acc/consumer/sessionDelete?sessionId=&userId=${id}`,
        {
          headers: getHeaders(token),
        }
      );

      console.log("Deleted successfully:", response.data);
      router.push("/login");
      toast.success("Session Killed successful!");
    } catch (error) {
      toast.error("Kill Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOneDelete = async (id, dataId) => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.delete(
        `https://twfroute.perisync.work/api/v1/acc/consumer/sessionDelete?sessionId=${id}&userId=${dataId}`,
        {
          headers: getHeaders(token),
        }
      );

      console.log("Deleted successfully:", response.data);
      router.push("/login");
      toast.success("Session Killed successful!");
    } catch (error) {
      toast.error("Kill Failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          "https://twfroute.perisync.work/api/v1/acc/consumer/sessionData?userId=2&page=1&size=5",
          {
            headers: getHeaders(token),
          }
        );
        setTable(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGetOpt = async (mfa) => {
    setLoading(true);
    try {
      const mfaStatus = !mfa;
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.post(
        `https://twfroute.perisync.work/api/v1/acc/profile/2fa/toggle`,
        {
          password: formData.authPassword,
          status: mfaStatus,
        },
        {
          headers: getHeaders(token),
        }
      );
      setOtpStep(true);
      if (
        mfaStatus
          ? toast.success("OTP Sent Successfully!...")
          : toast.success("Disabled successfully!...")
      )
        setUniqueId(response.data.msg);
      fetchData();
    } catch (err) {
      toast.error("Incorrect Password!");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/2fa/otpVerify",
        {
          otp: Number(otp),
          ids: uniqueId,
        },
        {
          headers: getHeaders(token),
        }
      );
      fetchData();
      toast.success("Verified Successfully!...");
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to Verify!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mx-auto max-w-7xl mt-6 lg:px-0">
      <div className="border border-gray-200 w-full rounded-md">
        <div className="h-50 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 rounded-t-md"></div>
        <div className="flex px-3 gap-15 py-3">
          <Image
            src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/apartments.pn"
            width={50}
            height={24}
            alt="profile picture"
          />
          <div className="py-3">
            <p className="text-xl">
              {data?.firstName} <span>{data?.lastName}</span>
            </p>
            <div className="text-gray-500 flex gap-2 mt-2">
              {" "}
              <BriefcaseBusiness size={18} className="mt-0.5" />
              <p className="text-gray-500 text-md">{data?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full mt-6">
        <TabsList className={"bg-white"}>
          <TabsTrigger
            value="profile"
            variant="profilePage"
            className={
              "bg-white px-6 rounded-md h-10 text-lg hover:cursor-pointer"
            }
          >
            <div className="flex gap-2">
              <CircleUser size={24} className="mt-1 translate-y-0.5" />
              <p>Profile</p>
            </div>
          </TabsTrigger>
          <TabsTrigger
            value="security"
            variant="securityPage"
            className={
              "ml-3 bg-white px-6 rounded-md h-10 text-lg hover:cursor-pointer"
            }
          >
            <div className="flex gap-2">
              <LockKeyhole size={24} className="mt-1 translate-y-0.5" />
              <p>Security</p>
            </div>
          </TabsTrigger>
        </TabsList>

        {/* {profile} */}
        <div className="mt-4">
          <Profile />
        </div>

        {/* {security} */}
        <TabsContent value="security">
          {/* {Reset Password} */}
          <div className="p-7 border border-gray-200 rounded-md">
            <h2 className="text-xl">Reset Password</h2>
            <div className="flex justify-between gap-10">
              <div className="mt-5 w-full">
                <div className="w-full">
                  <div className="relative w-full">
                    <FloatingInput
                      id="floating-1"
                      className="mt-1 w-full px-3 text-gray-700 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                      type="password"
                      value={formData.currentPassword}
                      onChange={(e) =>
                        handleChange("currentPassword", e.target.value)
                      }
                    />
                    <FloatingLabel htmlFor="floating-1">
                      Current Password
                    </FloatingLabel>
                  </div>

                  <div className="relative mt-5 w-full">
                    <FloatingInput
                      id="floating-2"
                      className="mt- w-full px-3 text-gray-700 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                      type="password"
                      value={formData.newPassword}
                      onChange={(e) =>
                        handleChange("newPassword", e.target.value)
                      }
                    />
                    <FloatingLabel htmlFor="floating-2">
                      New Password
                    </FloatingLabel>
                  </div>

                  <div className="relative mt-5 w-full">
                    <FloatingInput
                      id="floating-3"
                      className="mt- w-full px-3 text-gray-700 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        handleChange("confirmPassword", e.target.value)
                      }
                    />
                    <FloatingLabel htmlFor="floating-3">
                      Confirm Password
                    </FloatingLabel>
                  </div>

                  <Button
                    variant="outline"
                    className="mt-3 mr-3 rounded-md border border-gray-300 text-gray-500"
                    onClick={handleReset}
                  >
                    RESET
                  </Button>
                  <Button
                    variant="outline"
                    className={`mt-3 border-none rounded-md ${
                      formData.currentPassword === ""
                        ? "bg-gray-200"
                        : "bg-cyan-400 text-white hover:text-white hover:bg-cyan-500"
                    }`}
                    onClick={handleSave}
                    disabled={formData.currentPassword === "" || loading}
                  >
                    SAVE CHANGES
                  </Button>
                </div>
                <div></div>
              </div>

              <ul className="w-full mt-5 space-y-3 list-disc">
                <p className="">Password Requirements:</p>
                <li className="text-gray-500">
                  Minimum 8 characters long - the more, the better
                </li>
                <li className="text-gray-500">
                  At least one lowercase & one uppercase character
                </li>
                <li className="text-gray-500">
                  At least one number, symbol, or whitespace character
                </li>
              </ul>
            </div>
          </div>

          {/* {Two step verfiction} */}
          <div className="p-7 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between">
              <p className="text-xl">Two-steps verification</p>{" "}
              {data?.mfa ? (
                <Badge variant="destructive" className="bg-green-500">
                  Enabled
                </Badge>
              ) : (
                <div className="flex gap-2">
                  <p className="text-gray-600 text-sm mt-1">2FA</p>
                  <Badge variant="destructive" className={"bg-red-500"}>
                    Disabled
                  </Badge>
                </div>
              )}
            </div>
            {data?.mfa ? (
              <div>
                {" "}
                <p className="text-gray-500 mt-3">
                  2FA adds an additional layer of security to your account by
                  requiring more than just a password to log in.
                </p>
                <Dialog>
                  <form>
                    <DialogTrigger asChild>
                      {data?.mobileVerified ? (
                        <div className="flex gap-3">
                          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjMDBmZjA4IiBkPSJtMjMgMTJsLTIuNDQtMi43OGwuMzQtMy42OGwtMy42MS0uODJsLTEuODktMy4xOEwxMiAzTDguNiAxLjU0TDYuNzEgNC43MmwtMy42MS44MWwuMzQgMy42OEwxIDEybDIuNDQgMi43OGwtLjM0IDMuNjlsMy42MS44MmwxLjg5IDMuMThMMTIgMjFsMy40IDEuNDZsMS44OS0zLjE4bDMuNjEtLjgybC0uMzQtMy42OHptLTEzIDVsLTQtNGwxLjQxLTEuNDFMMTAgMTQuMTdsNi41OS02LjU5TDE4IDl6Ii8+PC9zdmc+" />
                          <p>Verified</p>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          className="bg-cyan-400 mt-4 hover:text-white border-none text-white px-4 rounded-md hover:bg-cyan-500"
                        >
                          DISABLE TWO-FACTOR AUTHENTICATION
                        </Button>
                      )}
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>
                          Disable Two-Factor Authentication
                        </DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4">
                        <Input
                          id="otp"
                          type="text"
                          value={formData.authPassword}
                          onChange={(e) =>
                            handleChange("authPassword", e.target.value)
                          }
                          placeholder="Enter Password"
                        />
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button
                            variant="outline"
                            onClick={() => setOtpStep(false)}
                          >
                            Cancel
                          </Button>
                        </DialogClose>

                        <Button
                          type="submit"
                          className={
                            formData.authPassword === ""
                              ? "bg-gray-300"
                              : "bg-cyan-500 hover:bg-cyan-600"
                          }
                          onClick={() => handleGetOpt(data?.mfa)}
                          disabled={formData.authPassword === "" || loading}
                        >
                          {loading ? "DISABLING..." : " DISABLE"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </form>
                </Dialog>
              </div>
            ) : (
              <div className="mt-4">
                {" "}
                <p>Two factor authentication is not enabled yet.</p>
                <p className="text-gray-500 mt-3">
                  2FA adds an additional layer of security to your account by
                  requiring more than just a password to log in.
                </p>
                <p className="text-gray-500 text-sm mt-3">
                  Note : Email and Mobile number should be verified .
                </p>
                <Dialog>
                  <form>
                    <DialogTrigger asChild>
                      {data?.mobileVerified ? (
                        <div className="flex gap-3">
                          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjMDBmZjA4IiBkPSJtMjMgMTJsLTIuNDQtMi43OGwuMzQtMy42OGwtMy42MS0uODJsLTEuODktMy4xOEwxMiAzTDguNiAxLjU0TDYuNzEgNC43MmwtMy42MS44MWwuMzQgMy42OEwxIDEybDIuNDQgMi43OGwtLjM0IDMuNjlsMy42MS44MmwxLjg5IDMuMThMMTIgMjFsMy40IDEuNDZsMS44OS0zLjE4bDMuNjEtLjgybC0uMzQtMy42OHptLTEzIDVsLTQtNGwxLjQxLTEuNDFMMTAgMTQuMTdsNi41OS02LjU5TDE4IDl6Ii8+PC9zdmc+" />
                          <p>Verified</p>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          className="bg-cyan-400 hover:cursor-pointer mt-4 w-74 hover:text-white border-none text-white px-2 rounded-md hover:bg-cyan-500"
                        >
                          ENABLE TWO-FACTOR AUTHENTICATION
                        </Button>
                      )}
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>
                          Enable Two-Factor Authentication
                        </DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4">
                        <div className="grid gap-3">
                          <Input
                            id="otp"
                            value={formData.authPassword}
                            type="text"
                            className={"py-4"}
                            onChange={(e) =>
                              handleChange("authPassword", e.target.value)
                            }
                            placeholder="Enter Password"
                            disabled={otpStep}
                          />
                          {otpStep ? (
                            <div className="flex gap-2">
                              <Input
                                id="otp"
                                value={formData.otp}
                                type="number"
                                onChange={(e) =>
                                  handleChange("otp", e.target.value)
                                }
                                placeholder="Enter OTP"
                                maxLength={6}
                                inputMode="numeric"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => handleGetOpt(data?.mfa)}
                                disabled={loading}
                              >
                                {loading ? "Resending OTP..." : "Resend OTP"}
                              </Button>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button
                            variant="outline"
                            onClick={() => setOtpStep(false)}
                            className={"rounded-md"}
                          >
                            Cancel
                          </Button>
                        </DialogClose>
                        {otpStep ? (
                          <Button
                            type="submit"
                            className={
                              otp === ""
                                ? "bg-gray-300 hover:bg-gray-300"
                                : "bg-cyan-500 hover:bg-cyan-600"
                            }
                            onClick={() => handleVerifyOtp()}
                            disabled={loading}
                          >
                            Enable
                          </Button>
                        ) : (
                          <Button
                            type="submit"
                            className={
                              formData.authPassword === ""
                                ? "bg-gray-300 rounded-md"
                                : "bg-cyan-500 hover:bg-cyan-600  rounded-md"
                            }
                            onClick={() => handleGetOpt()}
                            disabled={formData.authPassword === "" || loading}
                          >
                            {loading ? "Getting OTP..." : " GET OTP"}
                          </Button>
                        )}
                      </DialogFooter>
                    </DialogContent>
                  </form>
                </Dialog>
              </div>
            )}
            <p></p>
          </div>

          {/* {Device} */}
          <div className=" border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between border-b border-gray-200 py-6 px-6">
              <p className="text-xl mt-1">Devices</p>
              <AlertDialog>
                <AlertDialogTrigger className="bg-red-400  hover:cursor-pointer text-sm hover:bg-red-500 text-white px-4 py-2 rounded-md">
                  <div className="flex gap-2">
                    {" "}
                    <Trash2 size={18} />
                    KILL ALL SESSIONS
                  </div>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      your account and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className={"rounded-md"}>
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => handleDelete(data?.id)}
                      className={"bg-red-400 hover:bg-red-500 rounded-md"}
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <div>
              <Table className="w-full text-gray-600">
                <TableHeader>
                  <TableRow className="border-b border-gray-200 bg-[#f6f6f7]">
                    <TableHead className="w-[120px] border-r border-gray-200 px-5 py-4 text-gray-600">
                      NAME
                    </TableHead>
                    <TableHead className="w-[100px] border-r border-gray-200 px-5 text-gray-600">
                      LOCATION
                    </TableHead>
                    <TableHead className="w-[40px] border-r border-gray-200 px-5 text-gray-600">
                      CREATED AT
                    </TableHead>
                    <TableHead className="text-center w-[40px] text-gray-600">
                      ACTION
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {table?.data?.map((item, i) => (
                    <TableRow key={i} className="border-b border-gray-200">
                      <TableCell className="font-medium px-5 py-4">
                        <p>
                          <span>{item.os}-</span>
                          {item.browser}{" "}
                          <Badge
                            className={`text-white ${
                              item.current ? "bg-green-500" : "bg-white"
                            }`}
                          >
                            {item.current ? "Current" : ""}
                          </Badge>
                        </p>
                      </TableCell>

                      <TableCell className={"px-5"}>
                        {item.state}, <span>{item.country}</span>
                      </TableCell>
                      <TableCell className={"px-5"}>
                        {moment(item.createdAt)
                          .zone(0)
                          .format("MMM D, YYYY h:mm A")}
                      </TableCell>

                      <TableCell className="cursor-pointer text-center px-5">
                        <AlertDialog>
                          <AlertDialogTrigger className="hover:bg-gray-200 hover:cursor-pointer text-center text-white px-2 py-2 rounded-full">
                            <Trash2 className="text-red-400" size={18} />
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Are you absolutely sure?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will
                                permanently delete your account and remove your
                                data from our servers.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className={"rounded-md"}>
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  handleOneDelete(item.id, data.id)
                                }
                                className={
                                  "bg-red-400 hover:bg-red-500 rounded-md"
                                }
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="bg-white  dark:bg-[#1c1b22]">
                    <TableCell colSpan={5} className="text-right py-3 pr-7">
                      <div className="inline-flex items-center gap-2">
                        <p className="text-gray-600">Rows per page:</p>
                        <DropdownMenu>
                          <DropdownMenuTrigger className="px-2 py-1 border rounded-md">
                            {size}
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            {[5, 10, 15, 20, 50, 100].map((num) => (
                              <DropdownMenuItem
                                key={num}
                                onClick={() => setSize(num)}
                              >
                                {num}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <p className="ml-10 mr-10">
                          1-{table?.data?.length} of {table?.data?.length}
                        </p>
                        <div className="flex gap-3">
                          <div className="px-2 py-1 rounded-full hover:cursor-pointer hover:bg-gray-200">
                            <ChevronLeft size={18} className="mt-1" />
                          </div>
                          <div className="px-2 py-1 rounded-full hover:cursor-pointer hover:bg-gray-200">
                            <ChevronRight size={18} className="mt-1" />
                          </div>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default userProfile;

"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// import { toast } from "react-toastify";
import { toast } from "sonner";
import moment from "moment";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Profile from "@/pages/Profile";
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
import { Label } from "@/components/ui/label";
import { Trash2 } from "lucide-react";

const userProfile = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [uniqueId, setUniqueId] = useState(null);
  const router = useRouter();
  const [table, setTable] = useState(null);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.get(
        "https://twfroute.perisync.work/api/v1/acc/profile",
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
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("New password does not match the confirm password");
      return;
    }

    try {
      const token = localStorage.getItem("water-firm");

      const payload = {
        oldPassword: currentPassword,
        newPassword: newPassword,
      };

      const response = await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/resetPassword",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password Updated successful!");
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  const handleReset = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.delete(
        `https://twfroute.perisync.work/api/v1/acc/consumer/sessionDelete?sessionId=&userId=${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Deleted successfully:", response.data);
      router.push("/login");
      toast.success("Session Killed successful!");
    } catch (error) {
      toast.error("Kill Failed");
    }
  };

  const handleOneDelete = async (id, dataId) => {
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.delete(
        `https://twfroute.perisync.work/api/v1/acc/consumer/sessionDelete?sessionId=${id}&userId=${dataId}`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Deleted successfully:", response.data);
      router.push("/login");
      toast.success("Session Killed successful!");
    } catch (error) {
      toast.error("Kill Failed");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          "https://twfroute.perisync.work/api/v1/acc/consumer/sessionData?userId=2&page=1&size=5",
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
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
      const token = localStorage.getItem("water-firm");

      const response = await axios.post(
        `https://twfroute.perisync.work/api/v1/acc/profile/2fa/toggle`,
        {
          password: authPassword,
          status: mfaStatus,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setOtpStep(true);
      if (
        mfaStatus === true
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
      const token = localStorage.getItem("water-firm");

      await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/2fa/otpVerify",
        {
          otp: Number(otp),
          ids: uniqueId,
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
      toast.success("Verified Successfully!...");
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to Verify!");
    }
  };

  return (
    <div className="w-full mx-auto max-w-7xl mt-6 lg:px-0">
      <div className="border border-gray-200 w-full rounded-md">
        <div className="h-50 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 rounded-t-md"></div>
        <div className="flex px-3">
          {/* <Image src={data.url} width={100} height={100} alt="image" /> */}
          <div className="py-3">
            <p className="text-lg">
              {data?.firstName} <span>{data?.lastName}</span>
            </p>
            <p className="text-gray-500 text-md">{data?.name}</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full mt-8">
        <TabsList className={"bg-white"}>
          <TabsTrigger
            value="profile"
            className={
              "bg-white px-10 rounded-md h-10 text-lg hover:cursor-pointer"
            }
          >
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className={
              "ml-3 bg-white px-10 rounded-md h-10 text-lg hover:cursor-pointer"
            }
          >
            Security
          </TabsTrigger>
        </TabsList>

        {/* {profile} */}
        <div className="mt-4">
          <Profile />
        </div>

        {/* {security} */}
        <TabsContent value="security">
          {/* {Reset Password} */}
          <div className="p-4 border border-gray-200 rounded-md">
            <h2>Reset Password</h2>
            <div className="flex mt-5">
              <div>
                <Input
                  placeholder="Current Password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <Input
                  className="mt-3"
                  placeholder="New Password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Input
                  className="mt-3"
                  placeholder="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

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
                    currentPassword === ""
                      ? "bg-gray-200"
                      : "bg-cyan-400 text-white"
                  }`}
                  onClick={handleSave}
                  disabled={currentPassword === ""}
                >
                  SAVE CHANGES
                </Button>
              </div>
              <div></div>
            </div>
          </div>

          {/* {Two step verfiction} */}
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between">
              <p>Two-steps verification</p>{" "}
              {data?.mfa ? (
                <Badge variant="destructive" className="bg-green-500">
                  Enadbled
                </Badge>
              ) : (
                <Badge variant="destructive">Disabled</Badge>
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
                        <div className="grid gap-3">
                          <Input
                            id="otp"
                            type="text"
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder="Enter Password"
                          />
                        </div>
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
                            authPassword === ""
                              ? "bg-gray-300"
                              : "bg-cyan-500 hover:bg-cyan-600"
                          }
                          onClick={() => handleGetOpt(data?.mfa)}
                          disabled={authPassword === ""}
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
                <p className="text-gray-500 mt-3">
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
                          className="bg-cyan-400 mt-4 w-74 hover:text-white border-none text-white px-2 rounded-md hover:bg-cyan-500"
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
                            value={authPassword}
                            type="text"
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder="Enter Password"
                            disabled={otpStep}
                          />
                          {otpStep ? (
                            <div className="flex gap-2">
                              <Input
                                id="otp"
                                value={otp}
                                type="number"
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="Enter OTP"
                                maxLength={6}
                                inputMode="numeric"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => handleGetOpt(data?.mfa)}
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
                          >
                            Enable
                          </Button>
                        ) : (
                          <Button
                            type="submit"
                            className={
                              authPassword === ""
                                ? "bg-gray-300"
                                : "bg-cyan-500 hover:bg-cyan-600"
                            }
                            onClick={() => handleGetOpt()}
                            disabled={authPassword === ""}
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
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between border-b border-gray-200 py-2">
              <p>Devices</p>
              {/* <div onClick={() => handleDelete(data?.id)}>
                <Button className="bg-red-600 hover:bg-red-700">
                  KILL ALL SESSIONS
                </Button>
              </div> */}

              <AlertDialog>
                <AlertDialogTrigger className="bg-red-400 hover:cursor-pointer text-sm hover:bg-red-500 text-white px-4 py-1 rounded-md">
                  KILL ALL SESSIONS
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
            <Table className="w-full">
              <TableHeader>
                <TableRow className="border-b border-gray-200">
                  <TableHead className="w-[100px]">NAME</TableHead>
                  <TableHead>LOCATION</TableHead>
                  <TableHead>CREATED AT</TableHead>
                  <TableHead className="text-right">ACTION</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {table?.data?.map((item, i) => (
                  <TableRow key={i} className="border-b border-gray-200">
                    <TableCell className="font-medium">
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

                    <TableCell>
                      {item.state}, <span>{item.country}</span>
                    </TableCell>
                    <TableCell>
                      {moment(item.createdAt)
                        .zone(0)
                        .format("MMM D, YYYY h:mm A")}
                    </TableCell>

                    <TableCell className="text-right cursor-pointer">
                      <AlertDialog>
                        <AlertDialogTrigger className=" hover:cursor-pointer  text-white px-2 py-1 rounded-md">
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
                              onClick={() => handleOneDelete(item.id, data.id)}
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
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default userProfile;

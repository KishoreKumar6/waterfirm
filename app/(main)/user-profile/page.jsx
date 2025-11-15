"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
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

const userProfile = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();
  const [table, setTable] = useState(null);

  useEffect(() => {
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

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="w-full mx-auto px-4 lg:px-0">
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
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* {profile} */}
        <div>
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
                  className="mt-3 mr-3"
                  onClick={handleReset}
                >
                  RESET
                </Button>
                <Button variant="outline" className="mt-3" onClick={handleSave}>
                  SAVE CHANGES
                </Button>
              </div>
              <div></div>
            </div>
          </div>

          {/* {Two step verfiction} */}
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between">
              <p>Two-steps verification</p>
              <Badge variant="destructive">Disabled</Badge>
            </div>
            <p></p>
          </div>

          {/* {Device} */}
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between">
              <p>Devices</p>
              {/* <div onClick={() => handleDelete(data?.id)}>
                <Button className="bg-red-600 hover:bg-red-700">
                  KILL ALL SESSIONS
                </Button>
              </div> */}

              <AlertDialog>
                <AlertDialogTrigger className="bg-red-600 hover:cursor-pointer hover:bg-red-700 text-white px-2 py-1 rounded-md">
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
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDelete(data?.id)}>
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">NAME</TableHead>
                  <TableHead>LOCATION</TableHead>
                  <TableHead>CREATED AT</TableHead>
                  <TableHead className="text-right">ACTION</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {table?.data?.map((item, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">
                      <p>
                        <span>{item.os}-</span>
                        {item.browser}{" "}
                        {item.current === "true" ? "Current" : "Not current"}
                      </p>
                    </TableCell>

                    <TableCell>
                      {item.state}, <span>{item.country}</span>
                    </TableCell>
                    <TableCell>
                      {new Date(item.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </TableCell>

                    <TableCell className="text-right cursor-pointer">
                      <AlertDialog>
                        <AlertDialogTrigger className="bg-red-600 hover:cursor-pointer hover:bg-red-700 text-white px-2 py-1 rounded-md">
                          KILL ALL SESSIONS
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
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleOneDelete(item.id, data.id)}
                            >
                              Continue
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

"use client";
import React, { useEffect, useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Input } from "@/components/ui/input";
import moment from "moment";
// import { toast } from "react-toastify";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
import { TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const Profile = () => {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");
  const [flagNo, setFlagNo] = useState(null);
  const [uniqueId, setUniqueId] = useState(null);
  console.log(uniqueId, "uni");

  const [formData, setFormData] = useState({
    username: data?.name,
    firstName: data?.firstName,
    lastName: data?.lastName,
    familySize: data?.familyParticipants,
    phoneNo: data?.phoneNo,
    email: data?.email,
  });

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

  const handleCancelEdit = () => {
    setEditing(false);
    setFormData({
      username: data.name,
      firstName: data.firstName,
      lastName: data.lastName,
      familySize: data.familyParticipants,
      phoneNo: data.phoneNo,
      email: data.email,
    });
  };

  const handleSaveProfile = async (id) => {
    try {
      const token = localStorage.getItem("water-firm");

      await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/consumer/update",
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          familyParticipants: formData.familySize,
          phoneNo: formData.phoneNo,
          email: formData.email,
          dob: "24-09-09",
          id: id,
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
      // toast.success("Profile updated successfully!");
      toast.success("Profile updated successfully!");
      setEditing(false);
    } catch (error) {
      toast.error("Failed to update profile!");
    }
  };

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGetOpt = async (flagNo) => {
    setFlagNo(flagNo);
    setLoading(true);
    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.get(
        `https://twfroute.perisync.work/api/v1/acc/profile/toggleEmailMobile?flag=${flagNo}`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setOtpStep(true);
      setUniqueId(response.data.msg);
      toast.success("OTP Sent Successfully!...");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (flagNo) => {
    try {
      const token = localStorage.getItem("water-firm");

      await axios.put(
        "https://twfroute.perisync.work/api/v1/acc/profile/verifyEmailMobile",
        {
          flag: flagNo,
          otp: Number(otp),
          uniqueId: uniqueId,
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
      setEditing(false);
    } catch (error) {
      toast.error("Failed to Verify!");
    }
  };

  return (
    <div className="">
      <TabsContent value="profile" className="w-full">
        <div className="border border-gray-200 rounded-md w-full py-4">
          <div className=" flex justify-between p-4">
            <h1 className="text-2xl">Personal Details</h1>
            {!editing ? (
              <Button
                variant={"ghost"}
                onClick={() => setEditing(true)}
                className={"rounded-md"}
              >
                Edit
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleCancelEdit}
                  className={"rounded-md"}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleSaveProfile(data.id)}
                  className={"bg-green-500 hover:bg-green-600 rounded-md"}
                >
                  Save
                </Button>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3 p-4 border-t border-gray-200">
            <div>
              <p className="text-gray-500">Username</p>
              {editing ? (
                <Input
                  name="username"
                  value={formData?.username}
                  onChange={() => handleInput}
                />
              ) : (
                <p>{data?.name}</p>
              )}
            </div>
            <div>
              <p className="text-gray-500">First Name</p>
              {editing ? (
                <Input
                  name="firstName"
                  value={formData?.firstName}
                  onChange={handleInput}
                />
              ) : (
                <p>{data?.firstName}</p>
              )}
            </div>
            <div>
              <p className="text-gray-500">Last Name</p>
              {editing ? (
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInput}
                />
              ) : (
                <p>{data?.lastName}</p>
              )}
            </div>
            <div>
              <p className="text-gray-500">Family Size</p>
              {editing ? (
                <Input
                  name="familySize"
                  value={formData.familySize}
                  onChange={handleInput}
                />
              ) : (
                <p>{data?.familyParticipants}</p>
              )}
            </div>

            {/* {Phone No} */}
            <div>
              <div className="flex gap-3">
                <p className="text-gray-500">Mobile No</p>
                {data?.phoneNo === "" ? (
                  <Tooltip>
                    <TooltipTrigger>
                      <img
                        src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjZmY5NTAwIiBkPSJNMTMgOWExIDEgMCAxIDEtMiAwYTEgMSAwIDAgMSAyIDBtLTEgMi43NWEuNzUuNzUgMCAwIDEgLjc1Ljc1djVhLjc1Ljc1IDAgMSAxLTEuNSAwdi01YS43NS43NSAwIDAgMSAuNzUtLjc1Ii8+PHBhdGggZmlsbD0iI2ZmOTUwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTQuMjcgMy45OTNhMi43NSAyLjc1IDAgMCAwLTQuNTQgMGwtLjQzMi42MzJhNzYgNzYgMCAwIDAtNi45NDQgMTIuNTYzbC0uMDkuMjA4YTIuNTEgMi41MSAwIDAgMCAyLjAyNCAzLjQ5N2E2OS40IDY5LjQgMCAwIDAgMTUuNDI0IDBhMi41MSAyLjUxIDAgMCAwIDIuMDI0LTMuNDk3bC0uMDktLjIwOGE3NiA3NiAwIDAgMC02Ljk0NC0xMi41NjN6bS0zLjMwMi44NDZhMS4yNSAxLjI1IDAgMCAxIDIuMDY0IDBsLjQzMi42MzJhNzQuNCA3NC40IDAgMCAxIDYuODA2IDEyLjMxNWwuMDkuMjA4YTEuMDEgMS4wMSAwIDAgMS0uODE0IDEuNDA4Yy01LjAxNS41Ni0xMC4wNzcuNTYtMTUuMDkyIDBhMS4wMSAxLjAxIDAgMCAxLS44MTUtMS40MDhsLjA5LS4yMDhhNzQuNSA3NC41IDAgMCAxIDYuODA3LTEyLjMxNXoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
                        className=""
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Please Add Mobile No</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  ""
                )}
              </div>
              {editing ? (
                <Input
                  name="phoneNo"
                  value={formData.phoneNo}
                  onChange={handleInput}
                />
              ) : (
                <div className="flex gap-3">
                  <p className="mt-0.5">{data?.phoneNo || "---"}</p>{" "}
                  {data?.phoneNo === "" ? (
                    ""
                  ) : (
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
                              className="bg-amber-500 hover:text-white border-none h-8 -mt-3 text-white px-4 rounded-3xl hover:bg-amber-600"
                            >
                              Verify
                            </Button>
                          )}
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px] z-100">
                          <DialogHeader>
                            <DialogTitle>Verify Your Mobile Number</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4">
                            <div className="grid gap-3">
                              <Label htmlFor="name-1">Mobile Number</Label>
                              <p
                                id="name-1"
                                name="name"
                                className="text-gray-500 border-gray-300 border px-3 py-2 rounded-md"
                              >
                                {data?.phoneNo}
                              </p>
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
                                    onClick={() => handleGetOpt()}
                                  >
                                    {loading
                                      ? "Resending OTP..."
                                      : "Resend OTP"}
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
                                className="bg-green-500 hover:bg-green-600"
                                onClick={() => handleVerifyOtp(2)}
                              >
                                Verify
                              </Button>
                            ) : (
                              <Button
                                type="submit"
                                className="bg-green-500 rounded-md hover:bg-green-600"
                                onClick={() => handleGetOpt(2)}
                              >
                                {loading ? "Getting OTP..." : " GET OTP"}
                              </Button>
                            )}
                          </DialogFooter>
                        </DialogContent>
                      </form>
                    </Dialog>
                  )}
                </div>
              )}
            </div>

            {/* {email id} */}
            <div className="">
              <div className="flex gap-3">
                <p className="text-gray-500">Email ID</p>
                {data?.email === "" ? (
                  <Tooltip>
                    <TooltipTrigger>
                      <img
                        src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjZmY5NTAwIiBkPSJNMTMgOWExIDEgMCAxIDEtMiAwYTEgMSAwIDAgMSAyIDBtLTEgMi43NWEuNzUuNzUgMCAwIDEgLjc1Ljc1djVhLjc1Ljc1IDAgMSAxLTEuNSAwdi01YS43NS43NSAwIDAgMSAuNzUtLjc1Ii8+PHBhdGggZmlsbD0iI2ZmOTUwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTQuMjcgMy45OTNhMi43NSAyLjc1IDAgMCAwLTQuNTQgMGwtLjQzMi42MzJhNzYgNzYgMCAwIDAtNi45NDQgMTIuNTYzbC0uMDkuMjA4YTIuNTEgMi41MSAwIDAgMCAyLjAyNCAzLjQ5N2E2OS40IDY5LjQgMCAwIDAgMTUuNDI0IDBhMi41MSAyLjUxIDAgMCAwIDIuMDI0LTMuNDk3bC0uMDktLjIwOGE3NiA3NiAwIDAgMC02Ljk0NC0xMi41NjN6bS0zLjMwMi44NDZhMS4yNSAxLjI1IDAgMCAxIDIuMDY0IDBsLjQzMi42MzJhNzQuNCA3NC40IDAgMCAxIDYuODA2IDEyLjMxNWwuMDkuMjA4YTEuMDEgMS4wMSAwIDAgMS0uODE0IDEuNDA4Yy01LjAxNS41Ni0xMC4wNzcuNTYtMTUuMDkyIDBhMS4wMSAxLjAxIDAgMCAxLS44MTUtMS40MDhsLjA5LS4yMDhhNzQuNSA3NC41IDAgMCAxIDYuODA3LTEyLjMxNXoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
                        className=""
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Please Add Email Id</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  ""
                )}
              </div>
              {editing ? (
                <Input
                  name="email"
                  value={formData?.email}
                  onChange={handleInput}
                />
              ) : (
                <div className="lg:flex gap-3">
                  <p>{data?.email || "---"}</p>
                  {data?.email === "" ? (
                    ""
                  ) : (
                    <Dialog>
                      <form>
                        <DialogTrigger asChild>
                          {data?.emailVerified ? (
                            <div className="flex gap-3 mt-1">
                              <img
                                src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjMDBmZjA4IiBkPSJtMjMgMTJsLTIuNDQtMi43OGwuMzQtMy42OGwtMy42MS0uODJsLTEuODktMy4xOEwxMiAzTDguNiAxLjU0TDYuNzEgNC43MmwtMy42MS44MWwuMzQgMy42OEwxIDEybDIuNDQgMi43OGwtLjM0IDMuNjlsMy42MS44MmwxLjg5IDMuMThMMTIgMjFsMy40IDEuNDZsMS44OS0zLjE4bDMuNjEtLjgybC0uMzQtMy42OHptLTEzIDVsLTQtNGwxLjQxLTEuNDFMMTAgMTQuMTdsNi41OS02LjU5TDE4IDl6Ii8+PC9zdmc+"
                                className="w-4"
                              />
                              <p className="text-xs">Verified</p>
                            </div>
                          ) : (
                            <Button
                              variant="outline"
                              className="bg-amber-500 hover:text-white border-none text-white px-4 rounded-3xl hover:bg-amber-600"
                            >
                              Verify
                            </Button>
                          )}
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle>Verify Your Email</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4">
                            <div className="grid gap-3">
                              <Label htmlFor="name-1">Email</Label>
                              <p
                                id="name-1"
                                name="name"
                                className="text-gray-500 border-gray-300 border px-3 py-2 rounded-md"
                              >
                                {data?.email}
                              </p>
                            </div>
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
                                  onClick={() => handleGetOpt()}
                                >
                                  {loading ? "Resending OTP..." : "Resend OTP"}
                                </Button>
                              </div>
                            ) : (
                              ""
                            )}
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
                                className="bg-green-500 hover:bg-green-600"
                                onClick={() => handleVerifyOtp(1)}
                              >
                                Verify
                              </Button>
                            ) : (
                              <Button
                                type="submit"
                                className="bg-green-500 hover:bg-green-600"
                                onClick={() => handleGetOpt(1)}
                              >
                                {loading ? "Getting OTP..." : " GET OTP"}
                              </Button>
                            )}
                          </DialogFooter>
                        </DialogContent>
                      </form>
                    </Dialog>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        <div>
          <Alert className="text-amber-500 bg-orange-50 mt-5 rounded-md p-4 border-none">
            <TriangleAlert />
            <AlertTitle>
              {" "}
              Please note that changing your email or phone number will disable
              two-factor authentication (2FA), and you won't be able to reset
              your password using the 'forgot password' option.
            </AlertTitle>
          </Alert>
        </div>
        <div className="border border-gray-200 rounded-md w-full py-4 mt-5">
          <div className=" flex justify-between p-4">
            <h1 className="text-2xl">System Information</h1>
          </div>

          <div className="border-t lg:flex gap-5 border-gray-200 p-4">
            <div className="lg:w-100 w-full">
              <p className="text-gray-400 text-xs px-4">Last Updated</p>
              <p className="border w-full text-gray-400 border-gray-200 rounded-md p-4">
                {moment(data?.updatedAt).zone(0).format("MM/D/YYYY h:mm A")}
              </p>
            </div>
            <div className="lg:w-100 w-full">
              <p className="text-gray-400 text-xs px-4">Role</p>
              <p className="border text-gray-400 border-gray-200  w-full rounded-md p-4">
                {data?.role === "user" ? "Tenant" : "Admin"}
              </p>
            </div>
          </div>
        </div>
      </TabsContent>
    </div>
  );
};

export default Profile;

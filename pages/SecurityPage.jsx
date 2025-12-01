import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import { TOKEN_KEY, getHeaders } from "@/utils/constants";

const SecurityPage = ({
  data,
  formData,
  otpStep,
  setOtpStep,
  handleChange,
  uniqueId,
  setUniqueId,
}) => {
  const [loading, setLoading] = useState(false);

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
          otp: Number(formData.otp),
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
    <div className="p-7 border dark:border-gray-700 border-gray-200 mt-5 rounded-md">
      <div className="lg:flex justify-between">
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
                  <DialogTitle>Disable Two-Factor Authentication</DialogTitle>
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
                    <Button variant="outline" onClick={() => setOtpStep(false)}>
                      Cancel
                    </Button>
                  </DialogClose>

                  <Button
                    type="submit"
                    className={
                      !formData.authPassword
                        ? "bg-gray-300"
                        : "bg-cyan-500 hover:bg-cyan-600"
                    }
                    onClick={() => handleGetOpt(data?.mfa)}
                    disabled={!formData.authPassword || loading}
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
                  <Button className="bg-cyan-400 hover:cursor-pointer mt-4 text-xs lg:text-md hover:text-white border-none text-white px-2 rounded-md hover:bg-cyan-500">
                    ENABLE TWO-FACTOR AUTHENTICATION
                  </Button>
                )}
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Enable Two-Factor Authentication</DialogTitle>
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
                          onChange={(e) => handleChange("otp", e.target.value)}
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
                        !formData.otp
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
                      type="button"
                      className={
                        !formData.authPassword
                          ? "bg-gray-300 rounded-md"
                          : "bg-cyan-500 hover:bg-cyan-600  rounded-md"
                      }
                      onClick={() => handleGetOpt()}
                      disabled={!formData.authPassword || loading}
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
  );
};

export default SecurityPage;

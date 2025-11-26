"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
// import { toast } from "react-toastify";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

export default function Home() {
  const [emailOrMobile, setEmailOrMobile] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [otpLogin, setOtpLogin] = useState(false);
  const [otpSet, setOtpSet] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [autoGenrate, setAutoGenerate] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [familySize, setFamilySize] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const apiEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT;

  const handleLogin = async () => {
    setLoading(true);
    if (!emailOrMobile || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    const payload = {
      name: emailOrMobile,
      password: password,
      deviceInfo: {
        platform: "web",
        os: "Linux",
        browser: "Edge",
        device: "browser",
        ipAddress: "106.51.216.16",
        fbToken: "",
      },
      killSession: true,
    };

    try {
      const response = await axios.post(
        `${apiEndpoint}/api/v1/acc/consumer/login`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
          },
        }
      );
      localStorage.setItem("water-firm", response.headers.at);
      if (response.data.passwordAutoGenrate) {
        setAutoGenerate(true);
        return;
      }
      toast.success("Login successful!");
      router.push("/tenant-home");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtp = async () => {
    setLoading(true);
    if (!emailOrMobile) {
      toast.error("Please fill in all fields");
      return;
    }

    const payload = {
      email: emailOrMobile,
      type: "otp",
      deviceInfo: {
        platform: "web",
        os: "Linux",
        browser: "Edge",
        device: "browser",
        ipAddress: "106.51.216.16",
        fbToken: "",
      },
      killSession: true,
    };

    try {
      const token = localStorage.getItem("water-firm");
      const response = await axios.post(
        `${apiEndpoint}/api/v1/acc/consumer/login`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("OTP Sent Successfully!...");
      setOtpSet(true);
    } catch (error) {
      toast.error("Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async () => {
    setLoading(true);
    if (!otp) {
      toast.error("Please Fill OTP");
      return;
    }

    const payload = {
      email: emailOrMobile,
      otp: Number(otp),
      deviceInfo: {
        platform: "web",
        os: "Linux",
        browser: "Edge",
        device: "browser",
        ipAddress: "106.51.216.16",
        fbToken: "",
      },
    };

    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.post(
        `${apiEndpoint}/api/v1/acc/consumer/2fa/login`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Login Successfully!...");
      router.push("/tenant-home");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginPasswordGen = async () => {
    setLoading(true);
    if (
      firstName === "" ||
      lastName === "" ||
      familySize === "" ||
      newPassword === "" ||
      confirmPassword === ""
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    const payload = {
      firstName: firstName,
      lastName: lastName,
      password: confirmPassword,
      familyMembersCount: Number(familySize),
      deviceInfo: {
        platform: "web",
        os: "Linux",
        browser: "Edge",
        device: "browser",
        ipAddress: "106.51.216.16",
        fbToken: "",
      },
    };

    try {
      const token = localStorage.getItem("water-firm");
      const response = await axios.post(
        `${apiEndpoint}/api/v1/acc/consumer/setPassword/login`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Login successful!");
      router.push("/tenant-home");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const image =
    "https://development.d2eau5x2ip1t36.amplifyapp.com/images/apartments.png";

  return (
    <section className="">
      <div className="flex w-full items-center md:px-0 px-5">
        {/* {left side} */}
        <div className="w-full hidden font-jakarta-sans! left-login min-h-screen bg-[#1c2536]  items-center lg:flex justify-center">
          <div className="px-15">
            <h1 className="text-[33px] font-bold text-white">
              Welcome to TWF: The Water Firm
            </h1>
            <h2 className="text-gray-500 mt-2">
              Elevate water management with our smart metering. Join our
              eco-conscious community and embrace sustainability.
            </h2>
            <p className="text-white text-sm mt-6 font-bold">
              Step into the future with our dynamic client community:
            </p>
            <Image
              src={image}
              width={930}
              height={130}
              alt="image"
              className="mt-4"
            />
          </div>
        </div>

        {/* {right side} */}
        <div className="min-h-screen py-7 flex flex-col items-center  justify-center mx-auto bg-white relative">
          <div className="lg:w-[600px] flex flex-col justify-center h-full  grow md:w-[450px] w-full rounded-xl">
            <div className="max-w-[400px] mx-auto">
              <Image
                src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/thewaterfirm.png"
                width={400}
                height={100}
                alt="image"
              />
              <h2 className="text-2xl mt-4">Login</h2>
              {otpLogin ? (
                <div>
                  <p className="text-md text-gray-600 mb-6 mt-2">
                    Enter your verified email id or mobile number to receive an
                    OTP.
                  </p>
                  <div className="relative">
                    <label className="text-xs font-medium text-gray-500 absolute left-3 bottom-13">
                      Email ID / Mobile No
                    </label>
                    <Input
                      type="text"
                      value={emailOrMobile}
                      onChange={(e) => setEmailOrMobile(e.target.value)}
                      className="mt-1 w-full px-3 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                      placeholder="Enter  ID / Mobile No"
                    />{" "}
                  </div>

                  {otpSet && (
                    <div>
                      <div className="relative mt-3">
                        <label className="text-xs absolute left-3 bottom-12 font-medium text-gray-500">
                          OTP
                        </label>
                        <input
                          type="type"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          className="mt-1 w-full px-3 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                          placeholder="Enter Your OTP"
                        />
                        <p
                          className="absolute text-xs text-cyan-500 hover:cursor-pointer bottom-5 right-5"
                          onClick={() => handleOtp()}
                        >
                          Resend OTP
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Enter Your 6 digits OTP
                      </p>
                    </div>
                  )}

                  <p
                    className="text-right mt-4 text-gray-500 hover:cursor-pointer text-sm"
                    onClick={() => setOtpLogin(false)}
                  >
                    Login via Password
                  </p>

                  {otpSet ? (
                    <button
                      className="w-full bg-[#0dcaf0] text-white py-3 rounded-md font-semibold hover:bg-cyan-500 hover:cursor-pointer transition mt-4"
                      onClick={() => handleOtpVerify()}
                    >
                      {loading ? "Loading..." : "LOGIN"}
                    </button>
                  ) : (
                    <button
                      className="w-full bg-[#0dcaf0] text-white py-3 rounded-md font-semibold hover:bg-cyan-500 hover:cursor-pointer transition mt-4"
                      onClick={() => handleOtp()}
                    >
                      {loading ? "Loading..." : "GET OTP"}
                    </button>
                  )}
                </div>
              ) : (
                <div>
                  {autoGenrate ? (
                    <div>
                      <div>
                        <p>
                          Unlock your journey to smarter water usage and much
                          more!
                        </p>
                      </div>

                      <div className="mt-2">
                        <p className="text-xl text-gray-600">
                          Complete your profile
                        </p>
                        <Input
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="mt-4 w-full px-3 text-gray-500 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                          placeholder="First Name *"
                        />
                        <Input
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="mt-4 w-full px-3 text-gray-500 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                          placeholder="Last Name *"
                        />
                        <Input
                          type="text"
                          value={familySize}
                          onChange={(e) => setFamilySize(e.target.value)}
                          className="mt-3 w-full px-3 text-gray-500 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                          placeholder="Family Size *"
                        />
                      </div>

                      <div className="mt-3">
                        <p className="text-gray-600 text-xl">
                          Set new password
                        </p>
                        <Input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="mt-3 w-full px-3 text-gray-500 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                          placeholder="Enter New Password *"
                        />
                        <Input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="mt-3 w-full px-3 text-gray-500 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                          placeholder="Confirm Password *"
                        />
                        <Button
                          className={` w-full flex justify-center mt-5 hover:cursor-pointer rounded-md ${
                            firstName === "" ||
                            lastName === "" ||
                            familySize === "" ||
                            newPassword === "" ||
                            confirmPassword === ""
                              ? "bg-gray-300"
                              : "bg-cyan-400 hover:bg-cyan-500"
                          }`}
                          disabled={
                            firstName === "" ||
                            lastName === "" ||
                            familySize === "" ||
                            newPassword === "" ||
                            confirmPassword === ""
                          }
                          onClick={() => handleLoginPasswordGen()}
                        >
                          CONFIRM
                        </Button>

                        <div className="mt-4 text-center ">
                          <AlertDialog>
                            <AlertDialogTrigger className="hover:cursor-pointer text-gray-500">
                              Back to Login
                            </AlertDialogTrigger>
                            <AlertDialogContent side="top">
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  <p>Do you want to leave this page?</p>
                                  <p>Changes you made may not be saved.</p>
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className={"rounded-md"}>
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => setAutoGenerate(false)}
                                  className={
                                    "rounded-md hover:cursor-pointer hover:bg-blue-800"
                                  }
                                >
                                  OK
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-md text-gray-600 mb-6 mt-2">
                        Unlock your journey to smarter water usage and much
                        more!
                      </p>
                      <div className="space-y-4">
                        <div className="relative">
                          <label className="text-xs font-medium text-gray-500 absolute left-3 bottom-14 lg:bottom-13">
                            Email ID / Mobile No
                          </label>
                          <Input
                            type="email"
                            value={emailOrMobile}
                            onChange={(e) => setEmailOrMobile(e.target.value)}
                            className="mt-1 w-full px-3 text-gray-800 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                            placeholder="Enter email or mobile"
                          />
                        </div>

                        <div className="relative">
                          <label className="text-xs absolute left-3 bottom-14 lg:bottom-13 font-medium text-gray-500">
                            Password
                          </label>
                          <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full px-3 text-gray-800 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                            placeholder="Enter password"
                          />
                        </div>
                        <p
                          className="text-right text-gray-500 text-sm hover:cursor-pointer"
                          onClick={() => setOtpLogin(true)}
                        >
                          Login via OTP
                        </p>

                        <Button
                          className="w-full bg-[#0dcaf0] text-white py-6 rounded-md font-semibold hover:bg-cyan-500 hover:cursor-pointer transition text-center flex justify-center"
                          onClick={handleLogin}
                        >
                          {loading ? <Spinner /> : "LOGIN"}
                        </Button>
                        <p className="text-center text-gray-500 text-sm hover:cursor-pointer">
                          Forget Password?
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* {footer} */}
          <div className="w-full">
            <div className="">
              <div className="mt-6 text-[13px] text-center text-gray-500">
                Current version: 3.3.7
              </div>

              <div className="mt-1 lg:max-w-xl text-[13px] max-w-full mx-auto text-sm text-center justify-center text-gray-500 flex flex-wrap space-x-2">
                <p className="">
                  © 2024 Perisync Technologies Pvt Ltd - All rights reserved.
                </p>
                <Link href="#" className="hover:underline shrink-0">
                  | Contact Us
                </Link>
                <Link href="#" className="hover:underline">
                  | Privacy Policy
                </Link>
                <Link href="#" className="hover:underline">
                  | Terms & Conditions
                </Link>
                <Link href="#" className="hover:underline">
                  | Refund Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
      toast.success("Login successful!");
      router.push("/tenant-home");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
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

  const image =
    "https://development.d2eau5x2ip1t36.amplifyapp.com/images/apartments.png";

  return (
    <section>
      <div className="flex w-full items-center px-3">
        {/* {left side} */}
        <div className="w-full hidden border min-h-screen bg-[#1c2536]  items-center lg:flex justify-center">
          <div className="px-15">
            <h1 className="text-4xl font-bold text-white">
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

        <div className="min-h-screen flex items-center justify-center mx-auto bg-white relative">
          <div className="lg:w-[600px] md:w-[450px] w-full rounded-xl">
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
                  <p className="text-md text-gray-600 mb-6 mt-2">
                    Unlock your journey to smarter water usage and much more!
                  </p>
                  <div className="space-y-4">
                    <div className="relative">
                      <label className="text-xs font-medium text-gray-500 absolute left-3 bottom-13">
                        Email ID / Mobile No
                      </label>
                      <Input
                        type="email"
                        value={emailOrMobile}
                        onChange={(e) => setEmailOrMobile(e.target.value)}
                        className="mt-1 w-full px-3 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                        placeholder="Enter email or mobile"
                      />
                    </div>

                    <div className="relative">
                      <label className="text-xs absolute left-3 bottom-13 font-medium text-gray-500">
                        Password
                      </label>
                      <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 w-full px-3 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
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
                      className="w-full bg-[#0dcaf0] text-white py-6 rounded-md font-semibold hover:bg-cyan-500 hover:cursor-pointer transition"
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
            {/* {footer} */}
            <div className="">
              <div className="absolute right-0 w-full bottom-7">
                <div className="mt-6 text-sm text-center text-gray-700">
                  Current version: 3.3.7
                </div>

                <div className="mt-1 max-w-3xl lg:max-w-lg  mx-auto text-sm text-center justify-center text-gray-700 flex flex-wrap space-x-2">
                  <p className="shrink-0">
                    © 2024 Perisync Technologies Pvt Ltd - All rights reserved.
                  </p>
                  <Link href="#" className="hover:underline shrink-0">
                    | Contact Us |
                  </Link>
                  <Link href="#" className="hover:underline">
                    | Privacy Policy |
                  </Link>
                  <Link href="#" className="hover:underline">
                    | Terms & Conditions |
                  </Link>
                  <Link href="#" className="hover:underline">
                    | Refund Policy |
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

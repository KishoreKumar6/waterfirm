"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { FloatingInput, FloatingLabel } from "@/components/floatingLabel";
import AutoGeneratePage from "@/pages/AutoGeneratePage";
import {
  PUBLIC_ENDPOINT,
  TOKEN_KEY,
  getHeaders,
  pathName,
} from "@/utils/constants";

export default function Home() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [otpLogin, setOtpLogin] = useState(false);
  const [otpSet, setOtpSet] = useState(false);
  const [loading, setLoading] = useState(false);
  const [autoGenrate, setAutoGenerate] = useState(false);
  const [formData, setFormData] = useState({
    emailOrMobile: "",
    password: "",
    firstName: "",
    lastName: "",
    familySize: "",
    newPassword: "",
    confirmPassword: "",
    otp: "",
  });
  const DEVICEINFO = {
    platform: "web",
    os: "Linux",
    browser: "Edge",
    device: "browser",
    ipAddress: "106.51.216.16",
    fbToken: "",
  };
  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleLogin = async () => {
    setLoading(true);
    if (!formData.emailOrMobile || !formData.password) {
      toast.error("Please fill in all fields");
      setLoading(false);
      return;
    }
    const payload = {
      name: formData.emailOrMobile,
      password: formData.password,
      deviceInfo: DEVICEINFO,
      killSession: true,
    };
    try {
      const response = await axios.post(
        `${PUBLIC_ENDPOINT}/api/v1/acc/consumer/login`,
        payload,
        {
          headers: {
            "X-App-Id": 2,
          },
        }
      );
      localStorage.setItem(TOKEN_KEY, response.headers.at);
      if (response.data.passwordAutoGenrate) {
        setAutoGenerate(true);
        return;
      }
      toast.success("Login successful!");
      router.push(pathName.tenantHome);
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtp = async () => {
    setLoading(true);
    if (!formData.emailOrMobile) {
      toast.error("Please fill in all fields");
      setLoading(false);
      return;
    }
    const payload = {
      email: formData.emailOrMobile,
      type: "otp",
      deviceInfo: DEVICEINFO,
      killSession: true,
    };
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const response = await axios.post(
        `${PUBLIC_ENDPOINT}/api/v1/acc/consumer/login`,
        payload,
        {
          headers: getHeaders(token),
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
    if (!formData.otp) {
      toast.error("Please Fill OTP");
      setLoading(false);
      return;
    }
    const payload = {
      email: formData.emailOrMobile,
      otp: Number(formData.otp),
      deviceInfo: DEVICEINFO,
    };
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.post(
        `${PUBLIC_ENDPOINT}/api/v1/acc/consumer/2fa/login`,
        payload,
        {
          headers: getHeaders(token),
        }
      );
      toast.success("Login Successfully!...");
      router.push(pathName.tenantHome);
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
                      value={formData.emailOrMobile}
                      onChange={(e) =>
                        handleChange("emailOrMobile", e.target.value)
                      }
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
                          value={formData.otp}
                          onChange={(e) => handleChange("otp", e.target.value)}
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
                      disabled={loading}
                    >
                      {loading ? "Loading..." : "LOGIN"}
                    </button>
                  ) : (
                    <button
                      className="w-full bg-[#0dcaf0] text-white py-3 rounded-md font-semibold hover:bg-cyan-500 hover:cursor-pointer transition mt-4"
                      onClick={() => handleOtp()}
                      disabled={loading}
                    >
                      {loading ? "Loading..." : "GET OTP"}
                    </button>
                  )}
                </div>
              ) : (
                <div>
                  {autoGenrate ? (
                    <div>
                      <AutoGeneratePage
                        formData={formData}
                        handleChange={handleChange}
                        setAutoGenerate={setAutoGenerate}
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="text-md text-gray-600 mb-6 mt-2">
                        Unlock your journey to smarter water usage and much
                        more!
                      </p>
                      <div className="space-y-4">
                        <div className="relative">
                          <FloatingInput
                            id="floating-1"
                            className="mt-1 w-full px-3 text-gray-700 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                            value={formData.emailOrMobile}
                            onChange={(e) =>
                              handleChange("emailOrMobile", e.target.value)
                            }
                          />
                          <FloatingLabel htmlFor="floating-1">
                            Email ID / Mobile No
                          </FloatingLabel>
                        </div>

                        <div className="relative">
                          <div className="relative">
                            <FloatingInput
                              id="floating-2"
                              className="mt-1 w-full px-3 text-gray-700 py-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
                              type={showPassword ? "text" : "password"}
                              value={formData.password}
                              onChange={(e) =>
                                handleChange("password", e.target.value)
                              }
                            />
                            <FloatingLabel htmlFor="floating-2">
                              Enter Your Password
                            </FloatingLabel>
                            <Button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent hover:cursor-pointer text-gray-500 hover:text-gray-700 focus:outline-none"
                            >
                              {showPassword ? (
                                <EyeOff size={20} />
                              ) : (
                                <Eye size={20} />
                              )}
                            </Button>
                          </div>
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
                          disabled={loading}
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

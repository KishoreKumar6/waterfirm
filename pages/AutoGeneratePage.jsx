"use client";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FloatingInput, FloatingLabel } from "@/components/floatingLabel";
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
import { PUBLIC_ENDPOINT, getHeaders, TOKEN_KEY } from "@/utils/constants";

const AutoGenerate = ({ formData, handleChange }) => {
  const handleLoginPasswordGen = async () => {
    setLoading(true);
    if (
      formData.firstName === "" ||
      formData.lastName === "" ||
      formData.familySize === "" ||
      formData.newPassword === "" ||
      formData.confirmPassword === ""
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      password: formData.confirmPassword,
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
      const token = localStorage.getItem(TOKEN_KEY);
      const response = await axios.post(
        `${PUBLIC_ENDPOINT}/api/v1/acc/consumer/setPassword/login`,
        payload,
        {
          headers: getHeaders(token),
        }
      );
      localStorage.setItem(TOKEN_KEY, response.headers.at);
      toast.success("Login successful!");
      router.push("/tenant-home");
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div>
        <p>Unlock your journey to smarter water usage and much more!</p>
      </div>

      <div className="mt-1">
        <p className="text-xl text-gray-600">Complete your profile</p>

        <div className="relative mt-2">
          <FloatingInput
            id="floating-1"
            className="mt-1 w-full px-3 text-gray-700 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
            type="text"
            value={formData.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />
          <FloatingLabel htmlFor="floating-1">First Name *</FloatingLabel>
        </div>

        <div className="relative mt-3">
          <FloatingInput
            id="floating-2"
            className="mt-1 w-full px-3 text-gray-700 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
            type="text"
            value={formData.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
          <FloatingLabel htmlFor="floating-2">Last Name *</FloatingLabel>
        </div>

        <div className="relative mt-3">
          <FloatingInput
            id="floating-3"
            className="mt-1 w-full px-3 text-gray-700 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
            type="number"
            value={formData.familySize}
            onChange={(e) => handleChange("familySize", e.target.value)}
          />
          <FloatingLabel htmlFor="floating-3">Family Size *</FloatingLabel>
        </div>
      </div>

      <div className="mt-3">
        <p className="text-gray-600 text-xl">Set new password</p>

        <div className="relative mt-2">
          <FloatingInput
            id="floating-4"
            className="mt-1 w-full px-3 text-gray-700 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
            type="password"
            value={formData.newPassword}
            onChange={(e) => handleChange("newPassword", e.target.value)}
          />
          <FloatingLabel htmlFor="floating-4">
            Enter New Password *
          </FloatingLabel>
        </div>

        <div className="relative mt-3">
          <FloatingInput
            id="floating-5"
            className="mt-1 w-full px-3 text-gray-700 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0dcaf0]"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
          />
          <FloatingLabel htmlFor="floating-5">Confirm Password *</FloatingLabel>
        </div>
        <Button
          className={` w-full flex justify-center mt-5 hover:cursor-pointer rounded-md ${
            formData.firstName === "" ||
            formData.lastName === "" ||
            formData.familySize === "" ||
            formData.newPassword === "" ||
            formData.confirmPassword === ""
              ? "bg-gray-300"
              : "bg-cyan-400 hover:bg-cyan-500"
          }`}
          disabled={
            formData.firstName === "" ||
            formData.lastName === "" ||
            formData.familySize === "" ||
            formData.newPassword === "" ||
            formData.confirmPassword === ""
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
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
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
  );
};

export default AutoGenerate;

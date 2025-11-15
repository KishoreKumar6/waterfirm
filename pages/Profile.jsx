"use client";
import React, { useEffect, useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { toast } from "react-toastify";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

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
    setIsEditing(false);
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
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to update profile!");
    }
  };

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <TabsContent value="profile" className="w-full">
        <div className="border border-gray-200 rounded-md w-full py-4">
          <div className=" flex justify-between p-4">
            <h1 className="text-2xl">Personal Details</h1>
            {!isEditing ? (
              <Button variant={"ghost"} onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleCancelEdit}>
                  Cancel
                </Button>
                <Button onClick={() => handleSaveProfile(data.id)}>Save</Button>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3 p-4 border-t border-gray-200">
            <div>
              <p className="text-gray-500">Username</p>
              {isEditing ? (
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
              {isEditing ? (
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
              {isEditing ? (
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
              {isEditing ? (
                <Input
                  name="familySize"
                  value={formData.familySize}
                  onChange={handleInput}
                />
              ) : (
                <p>{data?.familyParticipants}</p>
              )}
            </div>
            <div>
              <p className="text-gray-500">Mobile No</p>
              {isEditing ? (
                <Input
                  name="phoneNo"
                  value={formData.phoneNo}
                  onChange={handleInput}
                />
              ) : (
                <p>{data?.phoneNo || "---"}</p>
              )}
            </div>
            <div>
              <p className="text-gray-500">Email ID</p>
              {isEditing ? (
                <Input
                  name="email"
                  value={formData.email}
                  onChange={handleInput}
                />
              ) : (
                <p>{data?.email || "---"}</p>
              )}
            </div>
          </div>
        </div>
        <div>
          <p className="text-amber-500 bg-orange-50 mt-5 rounded-md p-4">
            Please note that changing your email or phone number will disable
            two-factor authentication (2FA), and you won't be able to reset your
            password using the 'forgot password' option.
          </p>
        </div>
        <div className="border border-gray-200 rounded-md w-full py-4 mt-5">
          <div className=" flex justify-between p-4">
            <h1 className="text-2xl">System Information</h1>
          </div>

          <div className="border-t flex gap-5 border-gray-200 p-4">
            <p className="border w-full border-gray-200 rounded-md p-4">
              {new Date(data?.updatedAt)
                .toLocaleString("en-US", {
                  month: "2-digit",
                  day: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })
                .replace(",", "")}
            </p>
            <p className="border border-gray-200  w-full rounded-md p-4">
              {data?.role === "user" ? "Tenant" : "Admin"}
            </p>
          </div>
        </div>
      </TabsContent>
    </div>
  );
};

export default Profile;

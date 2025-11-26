"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "sonner";

const UserNotification = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [size, setSize] = useState(10);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tn/consumer/notification?page=1&size=${size}`,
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
        toast.error("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [size]);
  return (
    <div className="max-w-7xl mx-auto w-full">
      <div className="p-4 border border-gray-200 mt-5 rounded-md">
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <p className="">
            Notifications <span className="text-blue-500">{data?.total}</span>
          </p>
          <Button className="bg-red-600 hover:bg-red-700 rounded-md">
            CLEAR ALL
          </Button>
        </div>

        <div>
          {data?.data?.map((item, i) => (
            <div key={i} className="mt-5">
              <p>{item?.title}</p>
              <p>
                {" "}
                {new Date(item.createdAt).toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </p>
              <p className="bg-gray-200 dark:bg-gray-800 rounded-md p-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`mt-5 flex justify-center ${
            size >= data?.total ? "hidden" : "block"
          }`}
          onClick={() => setSize(size + 10)}
        >
          <Button
            className={
              "rounded-md bg-cyan-400 hover:bg-cyan-500 hover:cursor-pointer"
            }
          >
            LOAD MORE...
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserNotification;

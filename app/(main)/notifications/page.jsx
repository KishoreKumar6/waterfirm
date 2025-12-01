"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@iconify/react";
import moment from "moment";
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
import { TOKEN_KEY, getHeaders } from "@/utils/constants";

const UserNotification = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [size, setSize] = useState(10);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tn/consumer/notification?page=1&size=${size}`,
          {
            headers: getHeaders(token),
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

  const HandleClearAll = async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);

      const response = await axios.get(
        `https://twfroute.perisync.work/api/v1/tn/consumer/notification/hide?ID=-1`,
        {
          headers: getHeaders(token),
        }
      );
      toast.success("All Notifications Cleared Successfully!...");
    } catch (err) {
      toast.error("Failed to clear data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full">
      <div className=" border dark:border-gray-700 border-gray-200 mt-5 rounded-md">
        <div className="lg:flex p-5 justify-between border-b dark:border-gray-700 border-gray-200 pb-5">
          <div className="text-xl mt-3 text-gray-800 flex gap-2">
            <Icon
              icon="material-symbols-light:mail-outline-rounded"
              width="32"
              height="31"
              className="dark:text-gray-300"
            />
            <p className="mt-0.5 dark:text-gray-200">Notifications </p>
            <span className="text-blue-500">
              {data?.data?.total === 0 || data?.data.length === 0 ? (
                ""
              ) : (
                <Badge className="h-8 w-10 min-w-5 dark:bg-[#1a3952] rounded-full bg-cyan-100 text-cyan-400 px-1 font-mono tabular-nums">
                  {data?.total}
                </Badge>
              )}
            </span>
          </div>

          {data?.data?.total === 0 || data?.data.length === 0 ? (
            ""
          ) : (
            <AlertDialog>
              <AlertDialogTrigger className="bg-red-400 py-2 lg:py-0 mt-1 text-sm hover:bg-red-500 hover:cursor-pointer rounded-md px-4 text-white">
                <div className="flex gap-2">
                  <Icon icon="tabler:trash" width="19" height="20" />
                  CLEAR ALL
                </div>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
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
                    className="bg-red-400 mt-1 text-sm hover:bg-red-500 hover:cursor-pointer rounded-md px-4"
                    onClick={() => HandleClearAll()}
                  >
                    CLEAR ALL
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>

        {data?.data?.total === 0 || data?.data.length === 0 ? (
          <div className="h-80 text-cyan-500 text-sm flex justify-center items-center">
            Currently, there are no new notifications. We'll keep you posted
            with exciting updates as soon as they arrive!
          </div>
        ) : (
          <div>
            <div className="px-5">
              {data?.data?.map((item, i) => (
                <div key={i} className="mt-5">
                  <div className="lg:flex justify-between">
                    <p className="text-gray-700 dark:text-gray-300">
                      {item?.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {" "}
                      {moment(item.createdAt)
                        .zone(0)
                        .format("MMM D, YYYY h:mm A")}
                    </p>
                  </div>
                  <p className="bg-[#e6e6e7] dark:bg-[#37354d] text-gray-500 text-sm rounded-md mt-2 p-3">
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
                  "rounded-md bg-cyan-400 mb-3 hover:bg-cyan-500 hover:cursor-pointer dark:text-white"
                }
              >
                LOAD MORE...
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserNotification;

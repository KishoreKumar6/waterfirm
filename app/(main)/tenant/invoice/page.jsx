"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontalIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const MyBill = () => {
  const [billData, setData] = useState(null);
  const [size, setSize] = useState(5);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const router = useRouter();
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/invoice?page=1&size=${size}`,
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
      }
    };

    fetchData();
  }, [size]);

  const handleDownload = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="max-w-7xl rounded-md w-full border mt-5 mx-auto">
      <div>
        <p className="p-7 text-lg">Invoices</p>
      </div>
      <Table className={"w-full mx-auto"}>
        <TableHeader className="border-b border-gray-300 bg-gray-50 dark:bg-[#1c1b22]">
          <TableRow className="border-b border-gray-300">
            <TableHead className="w-[300px] text-sm py-5 pl-7">ID</TableHead>
            <TableHead className="w-[300px] py-5 text-xs">AMOUNT</TableHead>
            <TableHead className="w-[300px] py-5 text-xs">
              GENERATED AT
            </TableHead>
            <TableHead className="text-center w-[300px] text-xs py-5">
              ACTION
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-b border-gray-300 py-3">
          {billData?.data?.map((bill, i) => (
            <TableRow key={i} className="py-3">
              <TableCell className="font-medium text-gray-600 py-4 pl-7">
                {bill.billId}
              </TableCell>
              <TableCell className="font-medium text-gray-600">
                {bill.amount}
              </TableCell>
              <TableCell className="font-medium text-xs text-gray-600">
                {new Date(bill.createdAt).toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </TableCell>
              <TableCell className="font-medium flex justify-center ">
                <div className="hover:cursor-pointer px-2 py-1 hover:bg-gray-200 dark:hover:bg-[#1c1b22] rounded-full">
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <div
                        className={
                          "rounded-full text-gray-600 hover:cursor-pointer rotate-90"
                        }
                      >
                        <MoreHorizontalIcon className="mt-1" size={18} />
                      </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-40" align="end">
                      {/* <DropdownMenuLabel>File Actions</DropdownMenuLabel> */}
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() =>
                            router.push(
                              `/tenant/invoice/preview?id=${bill.url}`
                            )
                          }
                        >
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDownload(bill.url)}
                        >
                          Download
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow className="bg-white  dark:bg-[#1c1b22]">
            <TableCell colSpan={5} className="text-right py-3 pr-7">
              <div className="inline-flex items-center gap-2">
                <p className="text-gray-600">Rows per page:</p>
                <DropdownMenu>
                  <DropdownMenuTrigger className="px-2 py-1 border rounded-md">
                    {size}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {[5, 10, 15, 20, 50, 100].map((num) => (
                      <DropdownMenuItem key={num} onClick={() => setSize(num)}>
                        {num}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <p className="ml-10 mr-10">1-1 of {billData?.total}</p>
                <div className="flex gap-3">
                  <div className="px-2 py-1 rounded-full hover:cursor-pointer hover:bg-gray-200">
                    <ChevronLeft size={18} className="mt-1" />
                  </div>
                  <div className="px-2 py-1 rounded-full hover:cursor-pointer hover:bg-gray-200">
                    <ChevronRight size={18} className="mt-1" />
                  </div>
                </div>
              </div>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default MyBill;

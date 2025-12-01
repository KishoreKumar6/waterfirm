import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

const CustomProfile = () => {
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;
  const [customData, setMonth] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [startSlice, setStartSlice] = useState(0);
  const [endSlice, setEndSlice] = useState(10);
  const [clearButton, setClearButton] = useState(false);
  console.log(startSlice, endSlice, "slice");

  const fetchData = async () => {
    if (!startDate || !endDate) {
      toast.error("Please fill all the field");
      return;
    }

    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.get(
        `${apiEndpointTC}/api/v1/tc/tenant/consumption/range?startDate=${startDate}&endDate=${endDate}`,
        {
          headers: {
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMonth(response.data);
      setClearButton(true);
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleLeft = () => {
    if (startSlice === 0 || endSlice === 10) return;
    setStartSlice(startSlice - 10);
    setEndSlice(endSlice - 10);
  };

  const handleRight = () => {
    if (startSlice >= customData?.events?.length) return;
    setStartSlice(startSlice + 10);
    setEndSlice(endSlice + 10);
  };
  const handleClearButton = () => {
    setStartDate("");
    setEndDate("");
    setMonth(null);
    setClearButton(false);
  };

  console.log(startDate, "startdate");
  console.log(endSlice, "slice");

  return (
    <div className={`w-full`}>
      <div className="flex mb-6 justify-center max-w-xl mx-auto gap-4">
        <div>
          <Label className={"text-sm  ml-3"}>Start Date</Label>
          <Input
            type="date"
            placeholder="date"
            onChange={(e) => setStartDate(e.target.value)}
            className={"py-4 w-60"}
            value={startDate}
          />
        </div>
        <div>
          <Label className={"text-sm ml-3"}>End Date</Label>
          <Input
            type="date"
            placeholder="date"
            onChange={(e) => setEndDate(e.target.value)}
            className={"py-4 w-60"}
            value={endDate}
          />
        </div>
        {clearButton ? (
          <Button
            className={
              "bg-red-400 hover:bg-red-500 hover:cursor-pointer mt-7 rounded-md text-white hover:text-white"
            }
            onClick={() => handleClearButton()}
          >
            Clear
          </Button>
        ) : (
          <Button
            variant="outline"
            className={
              "bg-cyan-400 mt-7 rounded-md hover:cursor-pointer text-white hover:bg-cyan-500 hover:text-white"
            }
            onClick={() => fetchData()}
          >
            Submit
          </Button>
        )}
      </div>

      <Table className={"border dark:hover:bg-gray-800"}>
        <TableHeader
          className={
            "border-b border-gray-200 dark:hover:bg-gray-800 bg-gray-50 h-15"
          }
        >
          <TableRow
            className={
              "border-b dark:hover:bg-gray-800 border-gray-200  dark:bg-black/50"
            }
          >
            <TableHead
              className={"text-sm w-150 border-r-2 dark:hover:bg-gray-800"}
            >
              Date
            </TableHead>
            <TableHead className={"w-150 text-xs"}>
              CONSUMPTION (LITRES)
            </TableHead>
          </TableRow>
        </TableHeader>

        {customData ? (
          <TableBody className={"border-gray-300"}>
            {customData?.events?.slice(startSlice, endSlice).map((item, i) => (
              <TableRow className={"border-b border-gray-300"} key={i}>
                <TableCell className="font-medium py-4 dark:text-white">
                  {item.start}
                </TableCell>
                <TableCell className="font-medium dark:text-white">
                  {item.title}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        ) : (
          <TableBody>
            <TableRow>
              <TableCell
                colSpan={2}
                className={"text-center py-10 text-gray-500"}
              >
                No rows
              </TableCell>
            </TableRow>
          </TableBody>
        )}

        <TableFooter
          className={"bg-white w-full dark:bg-black/50 dark:text-white"}
        >
          <TableRow className={"border-t w-full border-gray-200"}>
            <TableCell colSpan={2} className={"mx-auto"}>
              <Pagination className={"flex justify-end"}>
                <PaginationContent>
                  <PaginationItem className="">
                    {!clearButton ? (
                      <div>0-0 of 0</div>
                    ) : (
                      <div>
                        {startSlice + 1} - {endSlice + 1} of{" "}
                        {customData?.events?.length || "0"}
                      </div>
                    )}
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => handleLeft()}
                      className={`cursor-pointer ${
                        startSlice === 0
                          ? "text-gray-400 hover:text-gray-400"
                          : ""
                      }`}
                      disabled={startSlice === 0}
                    />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext
                      onClick={() => handleRight()}
                      className={"cursor-pointer"}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default CustomProfile;

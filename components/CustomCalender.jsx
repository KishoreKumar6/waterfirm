import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { set } from "date-fns";
import { toast } from "sonner";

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
    if (startDate === null || endDate === null) {
      toast.error("Please fill all the field");
      return;
    }

    try {
      const token = localStorage.getItem("water-firm");

      const response = await axios.get(
        `${apiEndpointTC}/api/v1/tc/tenant/consumption/range?startDate=${startDate}&endDate=${endDate}`,
        {
          headers: {
            "Content-Type": "application/json",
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
    setMonth(null);
    setClearButton(false);
  };

  console.log(startDate, "startdate");
  // ${startDate && endDate ? "mt-150" : "mt-40"}

  return (
    <div className={`w-full absolute top-20`}>
      <div className="flex justify-center gap-4">
        <Input
          type="date"
          placeholder="date"
          onChange={(e) => setStartDate(e.target.value)}
        />
        <Input
          type="date"
          placeholder="date"
          onChange={(e) => setEndDate(e.target.value)}
        />
        {clearButton ? (
          <Button
            className={
              "bg-red-500 hover:bg-red-600 text-white hover:text-white"
            }
            onClick={() => handleClearButton()}
          >
            Clear
          </Button>
        ) : (
          <Button
            variant="outline"
            className={
              "bg-cyan-500 text-white hover:bg-cyan-600 hover:text-white"
            }
            onClick={() => fetchData()}
          >
            Submit
          </Button>
        )}
      </div>

      <Table className={"mt-10"}>
        <TableHeader className={"border-b border-gray-300"}>
          <TableRow className={"border-b border-gray-300 bg-gray-50"}>
            <TableHead className={"py-3"}>Date</TableHead>
            <TableHead>Consumption</TableHead>
          </TableRow>
        </TableHeader>

        {customData ? (
          <TableBody className={"border-gray-300"}>
            {customData?.events?.slice(startSlice, endSlice).map((item, i) => (
              <TableRow className={"border-b border-gray-300"}>
                <TableCell className="font-medium py-3">{item.start}</TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        ) : (
          <div className="text-center py-5">No rows</div>
        )}

        <TableFooter>
          <TableRow className={"border-t border-gray-300"}>
            <TableCell colSpan={2} className={"flex justify-end"}>
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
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
            <TableCell></TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default CustomProfile;

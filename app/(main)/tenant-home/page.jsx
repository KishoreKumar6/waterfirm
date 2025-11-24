"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
// import Chart from "react-apexcharts";
// import moment from "moment";
import { Bar, BarChart, XAxis, LineChart, Line } from "recharts";
import { toast } from "sonner";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip,
} from "@/components/ui/chart";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const TenantHome = () => {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [month, setMonth] = useState(null);
  const [year, setYear] = useState(null);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(undefined);
  const [one, setOne] = useState(null);
  const [formattedDate, setFormattedDate] = useState("10/2025");
  const apiEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT;
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const formattedStartDate = new Date().toLocaleDateString("en-US", {
    month: "2-digit",
    year: "numeric",
  });

  console.log(formattedStartDate, "date");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/usageWithBillValue`,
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
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/twoMonths?startDate=${formattedStartDate}&endDate=${formattedDate}`,
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setMonth(response.data);
      } catch (err) {
        toast.error("Failed to fetch data");
      }
    };

    fetchData();
  }, [formattedDate, formattedStartDate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/twoYears`,
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setYear(response.data);
      } catch (err) {
        toast.error("Failed to fetch data");
      }
    };

    fetchData();
  }, []);

  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "#2563eb",
    },
    mobile: {
      label: "Mobile",
      color: "#60a5fa",
    },
  };

  const handleSelect = (newDate) => {
    if (newDate) {
      setDate(newDate);
      const formatted = newDate.toLocaleDateString("en-US", {
        month: "2-digit",
        year: "numeric",
      });
      setFormattedDate(formatted);
      setOpen(false);
    }
  };

  // const monthData = month?.events?.map((item) => ({
  //   start: item.start.slice(8, 10),
  //   end: item.end,
  //   value: Number(item.title),
  // }));

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  console.log(days, "days");
  const monthData = days.map((day) => {
    const event = month?.events?.find(
      (item) => Number(item.start.slice(8, 10)) === day
    );
    return {
      start: day,
      end: event?.end,
      value: Number(event?.title),
    };
  });

  const yearData = year?.events?.PreviousYear?.map((item) => ({
    start: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
    value: Number(item.title),
  }));

  const handleMonChange = (newMonth) => {
    if (!newMonth) return;

    const startDate = newMonth.toLocaleDateString("en-US", {
      month: "2-digit",
      year: "numeric",
    });
    const endDate = formattedDate;
    fetch(
      `${apiEndpointTC}/api/v1/tc/tenant/twoMonths?startDate=${startDate}&endDate=${endDate}`,
      {
        method: "GET",
        headers: {
          "X-App-Id": 2,
          Authorization: `Bearer ${localStorage.getItem("water-firm")}`,
        },
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        console.log("API response:", data);
        setMonth(data);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
      });
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* {Header} */}

      {/* {Body} */}
      <div className="w-full">
        <div className="py-5 gap-5 lg:flex justify-between">
          {/* {left} */}
          <div className="text-center flex justify-around w-full lg:w-4/5 py-5 border rounded-md border-gray-200">
            <div>
              <h2 className="text-gray-500">Consumption Comparison</h2>
              <div className="flex mt-5  justify-between gap-8">
                <div>
                  <p className="text-gray-600">Current Month</p>
                  <p className="text-lg">
                    {data?.currentBillValue?.billValue || "0"} L
                  </p>
                </div>
                <div className="border-r border-gray-300"></div>
                <div>
                  <p className="text-gray-600">Previous Month</p>
                  <p className="text-lg">
                    {data?.previousMonthBillValue?.billValue || "0"} L
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-gray-200"></div>
            <div className="text-center w-1/5 mt-7">
              <p>{data?.todayAvg === null ? "0" : data?.totalAvg || "0"} L</p>
              <p className="text-gray-500 text-sm">Daily Average</p>
            </div>
          </div>
          {/* <div className="border border-gray-200"></div> */}

          {/* {right} */}
          <div className="w-full text-white border mt-5 lg:mt-0 border-gray-200 bg-[#00cfe8] p-5 rounded-md">
            <p className="text-lg font-bold">
              Flat & Floor No: {data?.flatNo}-{data?.floorNo}
            </p>
            <p>Total of 0 meters has been installed in my property.</p>
            <div className="grid grid-cols-2 mt-5 gap-5">
              <p>Serial No</p>
              <p>Meter Reading</p>
              <p>Last Updated</p>
              <p>Last Sync</p>
            </div>
          </div>
        </div>

        {/* {monthly consumption} */}
        <div className="max-w-7xl mx-auto">
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <p className="text-lg">Monthly Consumption</p>
            </div>

            <div className="">
              <div className="flex justify-between mt-3">
                <p>Nov 2025</p>
                <div className="flex flex-col gap-3">
                  <Label htmlFor="date" className="px-1">
                    Compare with
                  </Label>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        id="date"
                        className="w-48 justify-between font-normal"
                      >
                        {formattedDate || "Select date"}
                        <ChevronDownIcon />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto overflow-hidden p-0"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={date}
                        captionLayout="dropdown"
                        onSelect={handleSelect}
                        onMonthChange={(m) => {
                          handleMonChange(m);
                        }}
                        classNames={{
                          table: "hidden",
                          weekdays: "hidden",
                          week: "hidden",
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <ChartContainer config={chartConfig} className="h-[400px] w-full">
                <LineChart accessibilityLayer data={monthData}>
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <Line
                    dataKey="value"
                    fill="var(--color-desktop)"
                    radius={4}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
              <div className="flex justify-center gap-6">
                <p>November - 2025</p>
                <p>{formattedDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* {Yearly Consumption} */}
        <div>
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <p className="text-lg">Yearly Consumption</p>
            </div>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <LineChart accessibilityLayer data={yearData}>
                <XAxis
                  dataKey="start"
                  tickFormatter={(date) =>
                    new Date(date).toLocaleString("en", { month: "short" })
                  }
                  stroke="#6b7280"
                />
                <Line dataKey="value" fill="var(--color-desktop)" radius={4} />

                <ChartTooltip content={<ChartTooltipContent />} />
              </LineChart>
            </ChartContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantHome;

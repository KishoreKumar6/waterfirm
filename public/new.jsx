"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Bar, BarChart, XAxis } from "recharts";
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

const tenantHome = () => {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [month, setMonth] = useState(null);
  const [year, setYear] = useState(null);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(undefined);

  // FORMAT DATE → MM/YYYY
  const formatDate = (dateValue) => {
    const d = new Date(dateValue);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${month}/${year}`;
  };

  // FETCH 1: HOME PAGE DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tc/tenant/usageWithBillValue`,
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
        console.error(err.message);
      }
    };

    fetchData();
  }, []);

  // FETCH 2: MONTH DATA (DYNAMIC START & END DATE)
  useEffect(() => {
    const fetchMonthData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const today = new Date();
        const startDate = formatDate(date || today); // If date selected → use selected date; else use today

        const prevMonth = new Date(today);
        prevMonth.setMonth(prevMonth.getMonth() - 1);
        const endDate = formatDate(prevMonth);

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tc/tenant/twoMonths?startDate=${startDate}&endDate=${endDate}`,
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
        console.error(err.message);
      }
    };

    fetchMonthData();
  }, [date]); // refetch when calendar date changes

  // FETCH 3: YEAR DATA
  useEffect(() => {
    const fetchYearData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tc/tenant/twoYears`,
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
        console.error(err.message);
      }
    };

    fetchYearData();
  }, []);

  // CHART CONFIG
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

  // MONTH DATA
  const monthData =
    month?.events?.map((item) => ({
      start: item.start,
      end: item.end,
      value: Number(item.title),
    })) || [];

  // YEAR DATA
  const yearData = React.useMemo(() => {
    if (!year || !year.events) return [];

    const curr = year.events.CurrentYear || [];
    const prev = year.events.PreviousYear || [];

    const maxLength = Math.max(curr.length, prev.length);
    const list = [];

    for (let i = 0; i < maxLength; i++) {
      const currItem = curr[i];
      const prevItem = prev[i];

      const month =
        (currItem?.start?.slice(5, 7)) ||
        (prevItem?.start?.slice(5, 7)) ||
        String(i + 1);

      list.push({
        month: month,
        current: currItem ? Number(currItem.title) : 0,
        previous: prevItem ? Number(prevItem.title) : 0,
      });
    }

    return list;
  }, [year]);

  // TEMP DATA (REMOVE AFTER USING yearData)
  const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ];

  return (
    <div className="w-full  mx-auto">
      {/* Body */}
      <div className="w-full">
        {/* TOP SECTION */}
        <div className=" py-5 gap-5 lg:flex justify-between ">
          {/* LEFT CARD */}
          <div className="text-center flex justify-around w-full lg:w-4/5 py-5 border rounded-md border-gray-200">
            <div>
              <h2 className="text-gray-500">Consumption Comparison</h2>
              <div className="flex mt-5 gap-8">
                <div>
                  <p className="text-gray-600">Current Month</p>
                  <p className="text-lg">
                    {data?.currentBillValue?.billValue} L
                  </p>
                </div>
                <div className="border-r border-gray-300"></div>
                <div>
                  <p className="text-gray-600">Previous Month</p>
                  <p className="text-lg">
                    {data?.previousMonthBillValue?.billValue} L
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-gray-200"></div>
            <div className="text-center w-1/5 mt-7">
              <p>{data?.todayAvg === null ? "0" : data?.totalAvg} L</p>
              <p>Daily Average</p>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="w-full text-white border mt-5 lg:mt-0 border-gray-200 bg-[#00cfe8] p-5 rounded-md">
            <p className="text-lg font-bold">
              Flat & Floor No: {data?.flatNo}-{data?.floorNo}
            </p>
            <p>Total of 0 meters has been installed in my property.</p>
          </div>
        </div>

        {/* MONTHLY CHART */}
        <div className="p-4 border border-gray-200 mt-5 rounded-md">
          <div className="flex justify-between border-b border-gray-200 pb-3">
            <p className="text-lg">Monthly Consumption</p>
          </div>

          <div className="w-full">
            <div className="flex justify-between mt-3">
              <p>{formatDate(new Date())}</p>

              <div className="flex flex-col gap-3">
                <Label htmlFor="date" className="px-1">
                  Select Date
                </Label>

                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button variant="outline" id="date" className="w-48 justify-between font-normal">
                      {date ? date.toLocaleDateString() : "Select date"}
                      <ChevronDownIcon />
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      captionLayout="dropdown"
                      onSelect={(newDate) => {
                        setDate(newDate);
                        setOpen(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={monthData}>
                <XAxis
                  dataKey="start"
                  tickFormatter={(date) =>
                    new Date(date).toLocaleString("en", { month: "short" })
                  }
                  stroke="#6b7280"
                />
                <Bar dataKey="value" fill="var(--color-desktop)" radius={4} />
                <ChartTooltip content={<ChartTooltipContent />} />
              </BarChart>
            </ChartContainer>
          </div>
        </div>

        {/* YEARLY CHART */}
        <div className="p-4 border border-gray-200 mt-5 rounded-md">
          <div className="flex justify-between border-b border-gray-200 pb-3">
            <p className="text-lg">Yearly Comparison</p>
          </div>

          <div className="w-full">
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default tenantHome;


"use client"

import React, { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function Calendar22() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState(null)              // raw Date object
  const [formattedDate, setFormattedDate] = useState("") // formatted string

  const handleSelect = (newDate) => {
    if (newDate) {
      setDate(newDate)
      // format as MM/YYYY
      const formatted = newDate.toLocaleDateString("en-US", {
        month: "2-digit",
        year: "numeric",
      })
      setFormattedDate(formatted)
      setOpen(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor="date" className="px-1">
        Date of birth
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
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}


"use client";
import React, { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import axios from "axios";

const Page = () => {
  const [date, setDate] = useState(new Date());
  const [dayData, setDayData] = useState({}); // key/value map

  // Convert API events → { "2023-11-01": "140L", ... }
  const convertToDayData = (events) => {
    const map = {};
    events?.forEach((item) => {
      const key = item.start; // Already YYYY-MM-DD
      map[key] = item.title + " L"; // value
    });
    return map;
  };

  const fetchData = async (selectedDate) => {
    try {
      const token = localStorage.getItem("water-firm");

      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const year = selectedDate.getFullYear();

      const response = await axios.get(
        `https://twfroute.perisync.work/api/v1/tc/tenant/consumption/monthly?month=${month}&year=${year}`,
        {
          headers: {
            "Content-Type": "application/json",
            "X-App-Id": 2,
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDayData(convertToDayData(response.data.events));
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    fetchData(date); // load initial month
  }, []);

  const handleSelect = (newDate) => {
    setDate(newDate);
    fetchData(newDate);
  };

  return (
    <div>
      <Calendar
        mode="single"
        selected={date}
        onSelect={handleSelect}
        className="rounded-lg border w-full border-gray-300"
        components={{
          DayContent: ({ date }) => {
            const key = date.toISOString().split("T")[0];
            const value = dayData[key];

            return (
              <div className="flex flex-col items-center">
                <span>{date.getDate()}</span>

                {value && (
                  <p className="text-xs text-green-600 font-semibold">
                    {value}
                  </p>
                )}
              </div>
            );
          },
        }}
      />
    </div>
  );
};

export default Page;

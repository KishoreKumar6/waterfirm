"use client";
import React, { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import axios from "axios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Bar, BarChart, LineChart, Line, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const page = () => {
  const [date, setDate] = useState(new Date());
  const [monthData, setMonth] = useState(null);
  const [yearData, setYear] = useState(null);
  const [meterProfile, setMeterProfile] = useState(null);
  const [open, setOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("10/2025");
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const monthFormat = date?.toLocaleDateString("en-US", {
    month: "numeric",
  });
  const yearFormat = date?.toLocaleDateString("en-US", {
    year: "numeric",
  });

  console.log(yearFormat, "fordate");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/profile/list?page=1&size=1000`,
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setMeterProfile(response.data);
      } catch (err) {
        toast.error("Failed to fetch meter profile");
      }
    };

    fetchData();
  }, []);

  console.log(meterProfile, "meter");

  const profileId = meterProfile?.data?.map((item) => item.profileId).join(",");

  console.log(profileId, "id");

  // {monthlyData}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const profileId = meterProfile?.data
          ?.map((item) => item.profileId)
          .join(",");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/taggedProfile/usage/monthly?profileId=32&month=${monthFormat}&year=${yearFormat}`,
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

    fetchData();
  }, [meterProfile, monthFormat, yearFormat]);

  // {yearlyData}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/taggedProfile/usage/yearly?profileId=32&year=${yearFormat}`,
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

    fetchData();
  }, [yearFormat]);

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

  const monthStart =
    monthData?.events?.map((item) => ({
      start: item.start.slice(5, 7),
      end: item.end,
      value: Number(item.title),
    })) || [];

  const yearStart =
    yearData?.events?.map((item) => ({
      start: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
      value: Number(item.title),
    })) || [];

  const monthForYear = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // const startDate = monthData?.events?.map((item) => item.start);
  // console.log(startDate, "startDate");

  return (
    <div className="w-full">
      <Tabs defaultValue="month" className="w-full">
        <TabsList>
          <TabsTrigger value="month">Month</TabsTrigger>
          <TabsTrigger value="year">Year</TabsTrigger>
        </TabsList>

        {/* {month} */}
        <TabsContent value="month">
          <Tabs defaultValue="calendar" className="w-full">
            <TabsList>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
              <TabsTrigger value="barchart">BarChart</TabsTrigger>
              <TabsTrigger value="lineChart">LineChart</TabsTrigger>
            </TabsList>
            <div className="flex gap-5">
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    id="date"
                    className="w-48 justify-between font-normal"
                  >
                    {formattedDate || "Select date"}
                    {/* <ChevronDownIcon /> */}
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
                  />
                </PopoverContent>
              </Popover>
              <Select>
                <SelectTrigger className="w-[280px]">
                  <SelectValue placeholder="Select a Meter Profiles" />
                </SelectTrigger>
                <SelectContent>
                  {meterProfile?.data?.map((item, i) => (
                    <div key={i}>
                      <SelectGroup>
                        <SelectItem value="est">{item.profileName}</SelectItem>
                      </SelectGroup>
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* {calendar} */}
            <TabsContent value="calendar">
              <div className="relative">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-lg border w-[900px] border-gray-300"
                  buttonVariant="ghost"
                />
                <div className="absolute justify-between w-[900px] grid grid-cols-7 mt-5 bottom-0 px-10 ">
                  {monthData?.events?.map((item, i) => (
                    <div
                      key={i}
                      className="border border-gray-300 px-3 py-1 w-22 text-center mt-27 gap-5 bg-cyan-500 text-white rounded-md"
                    >
                      <p>{item.title} L</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            {/* {barchart} */}
            <TabsContent
              value="barchart"
              className="w-full border border-gray-300"
            >
              <ChartContainer config={chartConfig} className=" w-full">
                <p className="text-lg font-bold p-3">BarChart</p>
                <BarChart accessibilityLayer data={monthStart}>
                  <XAxis
                    dataKey="start"
                    tickFormatter={(date) =>
                      new Date(date).toLocaleString("en", { month: "short" })
                    }
                    stroke="#6b7280"
                  />
                  <Bar
                    dataKey="value"
                    fill="var(--color-desktop)"
                    radius={4}
                    className="w-full"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </TabsContent>

            {/* {linechart} */}
            <TabsContent
              value="lineChart"
              className="w-full border border-gray-300"
            >
              <ChartContainer
                config={chartConfig}
                className="min-h-[500px] w-full"
              >
                <p className="text-lg font-bold p-3">LineChart</p>
                <LineChart accessibilityLayer data={monthStart}>
                  <XAxis
                    dataKey="start"
                    tickFormatter={(date) =>
                      new Date(date).toLocaleString("en", { month: "short" })
                    }
                    stroke="#6b7280"
                  />
                  <Line
                    dataKey="value"
                    fill="var(--color-desktop)"
                    radius={4}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* {year} */}
        <TabsContent value="year">
          <Tabs defaultValue="calendar" className="w-full">
            <TabsList>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
              <TabsTrigger value="barChart">BarChart</TabsTrigger>
              <TabsTrigger value="lineChart">LineChart</TabsTrigger>
            </TabsList>
            <div className="flex gap-5">
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    id="date"
                    className="w-48 justify-between font-normal"
                  >
                    {formattedDate || "Select date"}
                    {/* <ChevronDownIcon /> */}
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
                  />
                </PopoverContent>
              </Popover>
              <Select>
                <SelectTrigger className="w-[280px]">
                  <SelectValue placeholder="Select a Meter Profiles" />
                </SelectTrigger>
                <SelectContent>
                  {meterProfile?.data?.map((item, i) => (
                    <div key={i}>
                      <SelectGroup>
                        <SelectItem value="est">{item.profileName}</SelectItem>
                      </SelectGroup>
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* {calendar} */}
            <TabsContent value="calendar" className="relative">
              <div className=" w-full relative">
                {yearData?.events === null ? (
                  "No Events In This Year"
                ) : (
                  <div className="grid grid-cols-4 border border-gray-200 h-full">
                    {yearData?.events?.map((item, i) => (
                      <div
                        key={i}
                        className="border border-gray-300 w-full text-center p-5"
                      >
                        <p>{item.start}</p>
                        <p className="bg-cyan-500 text-white mt-4">
                          {item.title} L
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* {BarChart} */}
            <TabsContent
              value="barChart"
              className="w-full border border-gray-300"
            >
              <ChartContainer config={chartConfig} className="w-full">
                <p className="text-lg font-bold p-3">BarChart</p>
                <BarChart accessibilityLayer data={yearStart}>
                  <XAxis
                    dataKey="start"
                    tickFormatter={(date) =>
                      new Date(date).toLocaleString("en", { month: "short" })
                    }
                    stroke="#6b7280"
                  />
                  <Bar
                    dataKey="value"
                    fill="var(--color-desktop)"
                    radius={4}
                    className="w-full"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </TabsContent>

            {/* {lineChart} */}
            <TabsContent
              value="lineChart"
              className="w-full border border-gray-300"
            >
              <ChartContainer
                config={chartConfig}
                className="min-h-[500px] w-full"
              >
                <p className="text-lg font-bold p-3">LineChart</p>
                <LineChart accessibilityLayer data={yearStart}>
                  <XAxis
                    dataKey="start"
                    tickFormatter={(date) =>
                      new Date(date).toLocaleString("en", { month: "short" })
                    }
                    stroke="#6b7280"
                  />
                  <Line
                    dataKey="value"
                    fill="var(--color-desktop)"
                    radius={4}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default page;

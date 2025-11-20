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
import CustomCalender from "@/components/CustomCalender";

const page = () => {
  const [date, setDate] = useState(new Date());
  const [monthData, setMonth] = useState(null);
  const [yearData, setYear] = useState(null);
  const [open, setOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("10/2025");
  const [formattedDateYear, setFormattedDateYear] = useState("2025");
  const [showCustomTab, setShowCustomTab] = useState(false);
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const monthFormat = date?.toLocaleDateString("en-US", {
    month: "numeric",
  });
  const yearFormat = date?.toLocaleDateString("en-US", {
    year: "numeric",
  });

  console.log(yearFormat, "fordate");

  // {monthly}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/consumption/monthly?month=${monthFormat}&year=${yearFormat}`,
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
  }, [monthFormat, yearFormat]);

  // {yearly}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/consumption/yearly?year=${yearFormat}`,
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

      const formatYear = newDate.toLocaleDateString("en-US", {
        year: "numeric",
      });
      setFormattedDate(formatted);
      setFormattedDateYear(formatYear);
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

  const monthStart = monthData?.events?.map((item) => ({
    // start: [
    //   1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    //   21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
    // ],
    start: item.start.slice(8, 10),
    end: item.end,
    value: Number(item.title),
  }));

  const yearStart = yearData?.events?.map((item) => ({
    start: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
    value: Number(item.title),
  }));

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

  // const itemTitle = monthData?.events?.map((item) => item.title);
  // console.log(itemTitle, "title");

  const eventsByDate = monthData?.events?.reduce((acc, item) => {
    const dayNumber = new Date(item.start).getDate();
    acc[dayNumber] = item.title;
    return acc;
  }, {});
  console.log(eventsByDate, "eventday");

  return (
    <div className="w-full max-w-7xl min-h-screen mx-auto border border-gray-200 p-10 rounded-md">
      <Tabs defaultValue="month" className="w-full relative">
        <TabsList className="">
          <div onClick={() => setShowCustomTab(false)}>
            <TabsTrigger value="month">Month</TabsTrigger>
          </div>
          <TabsTrigger value="year">Year</TabsTrigger>
        </TabsList>

        {/* {month} */}
        <TabsContent value="month">
          <Tabs defaultValue="calendar" className="w-full relative">
            {!showCustomTab && (
              <TabsList className="absolute top-0 right-22">
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
                <TabsTrigger value="barchart">BarChart</TabsTrigger>
                <TabsTrigger value="lineChart">LineChart</TabsTrigger>
              </TabsList>
            )}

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

            {/* {calendar} */}
            {/* <TabsContent value="calendar">
              <Button
                onClick={() => setShowCustomTab(true)}
                className="absolute top-0 right-0 z-50 bg-gray-200 text-black hover:bg-gray-300"
              >
                Custom
              </Button>
              <div className="relative">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-lg border w-full mx-auto border-gray-300"
                  buttonVariant="ghost"
                  // itemTitle={itemTitle}
                  itemTitle={eventsByDate}
                />
              </div>
            </TabsContent> */}
            {!showCustomTab && (
              <TabsContent value="calendar">
                <Button
                  onClick={() => setShowCustomTab(true)}
                  className="absolute top-0 right-0 bg-gray-200 text-black hover:bg-gray-300"
                >
                  Custom
                </Button>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-lg border w-full mx-auto border-gray-300"
                  buttonVariant="ghost"
                  itemTitle={eventsByDate}
                />
              </TabsContent>
            )}
            {/* {barchart} */}
            <TabsContent value="barchart" className="w-full h-[400px]">
              <ChartContainer config={chartConfig} className=" w-full">
                <p className="text-lg font-bold p-3">BarChart</p>
                <BarChart accessibilityLayer data={monthStart}>
                  <XAxis
                    dataKey="start"
                    // tickFormatter={(date) =>
                    //   new Date(date).toLocaleString("en", { month: "short" })
                    // }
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
            <TabsContent value="lineChart" className="w-full">
              <ChartContainer
                config={chartConfig}
                className="min-h-[500px] w-full"
              >
                <p className="text-lg font-bold p-3">LineChart</p>
                <LineChart accessibilityLayer data={monthStart}>
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <Line
                    dataKey="value"
                    fill="var(--color-desktop)"
                    radius={4}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
            </TabsContent>

            {showCustomTab && (
              <TabsList className={"bg-white text-black w-full"}>
                <CustomCalender />
              </TabsList>
            )}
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
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="date"
                  className="w-48 justify-between font-normal"
                >
                  {formattedDateYear || "Select date"}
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
            <TabsContent value="barChart" className="w-full">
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
            <TabsContent value="lineChart" className="w-full">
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

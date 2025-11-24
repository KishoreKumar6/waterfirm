"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import axios from "axios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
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
import { Icon } from "@iconify/react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Page = () => {
  const [date, setDate] = useState(new Date());
  const [monthData, setMonth] = useState(null);
  const [yearData, setYear] = useState(null);
  const [open, setOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("10/2025");
  const [formattedDateYear, setFormattedDateYear] = useState("2025");
  const [yearOfYear, setYearOfYear] = useState(2025);
  const [showCustomTab, setShowCustomTab] = useState(false);
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;
  const [calHide, setCalHide] = useState(false);

  console.log(date, "datae");

  const monthFormat = date?.toLocaleDateString("en-US", {
    month: "numeric",
  });
  const yearFormat = date?.toLocaleDateString("en-US", {
    year: "numeric",
  });

  console.log(yearFormat, monthFormat, "fordate");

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
          `${apiEndpointTC}/api/v1/tc/tenant/consumption/yearly?year=${yearOfYear}`,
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
  }, [yearOfYear]);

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

  const eventsByDate = useMemo(() => {
    return monthData?.events?.reduce((acc, item) => {
      const dayNumber = new Date(item.start).getDate();
      acc[dayNumber] = item.title;
      return acc;
    }, {});
  }, [monthData]);

  console.log(eventsByDate, "eventday");
  const handleMonChange = (newMonth) => {
    const month = newMonth.getMonth() + 1;
    const year = newMonth.getFullYear();
    fetch(
      `${apiEndpointTC}/api/v1/tc/tenant/consumption/monthly?month=${month}&year=${year}`,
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
  const handleLeftYear = () => {
    if (yearOfYear === 2025) return;
    setYearOfYear(yearOfYear + 1);
  };
  const handleRightYear = () => {
    if (yearOfYear === 2022) return;
    setYearOfYear(yearOfYear - 1);
  };

  const month = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const monMap = month.map((item) => item);

  return (
    <div className="w-full max-w-7xl min-h-150 mx-auto border border-gray-200 p-7 rounded-md relative">
      <Tabs defaultValue="month" className="w-full">
        <TabsList className="absolute top-11 right-32 z-50">
          <div onClick={() => setShowCustomTab(false)}>
            <TabsTrigger value="month">Month</TabsTrigger>
          </div>
          <TabsTrigger value="year">Year</TabsTrigger>
        </TabsList>

        {/* {month} */}
        <TabsContent value="month">
          <Tabs defaultValue="calendar" className="w-full relative">
            {!showCustomTab && (
              <TabsList className={`absolute top-4 right-60`}>
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
                <TabsTrigger value="barchart">BarChart</TabsTrigger>
                <TabsTrigger value="lineChart">LineChart</TabsTrigger>
              </TabsList>
            )}

            <Calendar
              fromYear={2020}
              toYear={2030}
              selected={date}
              month={date}
              onSelect={setDate}
              classNames={{
                table: "hidden",
                weekdays: "hidden",
                week: "hidden",
              }}
              onMonthChange={(m) => {
                setDate(m);
                handleMonChange(m);
              }}
            />

            {/* {calendar} */}
            {!showCustomTab && (
              <TabsContent value="calendar">
                <Button
                  onClick={() => setShowCustomTab(true)}
                  className="absolute top-4 right-0 bg-gray-100 dark:bg-gray-800 dark:text-white text-black hover:bg-gray-300"
                >
                  Custom
                </Button>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                  }}
                  month={date}
                  onMonthChange={(m) => {
                    setDate(m);
                    handleMonChange(m);
                  }}
                  className="rounded-lg border w-full mx-auto border-gray-300"
                  buttonVariant="ghost"
                  itemTitle={eventsByDate}
                  monthFormat={monthFormat}
                  yearFormat={yearFormat}
                />
              </TabsContent>
            )}

            {/* {barchart} */}
            <TabsContent value="barchart" className="w-full">
              <ChartContainer
                config={chartConfig}
                className=" w-full h-[400px] border border-gray-200"
              >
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
              {/* <Calendar
                fromYear={2020}
                toYear={2030}
                selected={date}
                onSelect={setDate}
                classNames={{
                  table: "hidden",
                  weekdays: "hidden",
                  week: "hidden",
                }}
                onMonthChange={(m) => {
                  handleMonChange(m);
                }}
                className={"absolute bottom-105"}
              /> */}
              <ChartContainer
                config={chartConfig}
                className="h-[400px] w-full border border-gray-200"
              >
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
              <TabsList
                className={"bg-white dark:bg-black/1 text-black w-full"}
              >
                <Button className="absolute top-4 right-0 bg-cyan-100 hover:bg-cyan-200 text-cyan-500 hover:text-cyan-600">
                  Custom
                </Button>
                <CustomCalender />
              </TabsList>
            )}
          </Tabs>
        </TabsContent>

        {/* {year} */}
        <TabsContent value="year">
          <Tabs defaultValue="calendar" className="w-full relative">
            {!showCustomTab && (
              <TabsList className={`absolute top-4 right-60`}>
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
                <TabsTrigger value="barChart">BarChart</TabsTrigger>
                <TabsTrigger value="lineChart">LineChart</TabsTrigger>
              </TabsList>
            )}
            <div>
              <div className="flex gap-4 mt-5">
                <Icon
                  icon="iconamoon:arrow-left-2-bold"
                  width="24"
                  height="24"
                  onClick={() => handleRightYear()}
                  className={`cursor-pointer hover:bg-gray-100 rounded-full ${
                    yearOfYear === 2022 ? "text-gray-500" : ""
                  }`}
                />
                {yearOfYear}
                <Icon
                  icon="iconamoon:arrow-right-2-bold"
                  width="24"
                  height="24"
                  className={`cursor-pointer hover:bg-gray-100 rounded-full ${
                    yearOfYear === 2025 ? "text-gray-500" : ""
                  }`}
                  onClick={() => handleLeftYear()}
                />
              </div>
            </div>

            {/* {calendar} */}
            {!showCustomTab && (
              <TabsContent value="calendar" className="mt-18">
                <Button
                  onClick={() => setShowCustomTab(true)}
                  className="absolute top-4 right-0 bg-gray-100 dark:bg-gray-800 dark:text-white text-black hover:bg-gray-300"
                >
                  Custom
                </Button>
                <div className=" w-full relative">
                  {yearData?.events === null ? (
                    "No Events In This Year"
                  ) : (
                    <div className="grid grid-cols-4 border border-gray-200 h-full">
                      {yearData?.events?.map((item, i) => (
                        <Card
                          key={i}
                          className={
                            "border border-gray-200 rounded-none shadow-none"
                          }
                        >
                          <div className=" border-gray-300 w-full text-center p-5">
                            <CardDescription>
                              <p>{item.start}</p>
                            </CardDescription>
                            <CardContent>
                              <p className="bg-cyan-500 text-white mt-4">
                                {item.title} L
                              </p>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            )}

            {/* {BarChart} */}
            <TabsContent value="barChart" className="w-full">
              <ChartContainer config={chartConfig} className="w-full h-[400px]">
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
                className=" h-[400px] w-full"
              >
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

            {showCustomTab && (
              <TabsList
                className={"bg-white dark:bg-black/1 text-black w-full"}
              >
                <Button className="absolute top-4 right-0 bg-cyan-100 hover:bg-cyan-200 text-cyan-500 hover:text-cyan-600">
                  Custom
                </Button>
                <CustomCalender />
              </TabsList>
            )}
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Page;

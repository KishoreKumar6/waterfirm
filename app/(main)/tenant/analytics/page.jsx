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
import { Bar, BarChart, LineChart, LabelList, Line, XAxis } from "recharts";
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
  const [closeCustomTab, setCloseCustomTab] = useState(false);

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
    consumption: Number(item.title),
  }));

  const yearStart = yearData?.events?.map((item) => ({
    start: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "July",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    consumption: Number(item.title),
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

  const monthName = [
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

  return (
    <div className="w-full mt-6 max-w-7xl min-h-150 mx-auto overflow-auto border border-gray-200 p-7 rounded-md ">
      <Tabs defaultValue="month" className="min-w-[800px] relative">
        <TabsList className="absolute top-0 bg-white right-0 z-50">
          <div onClick={() => setShowCustomTab(false)}>
            <div className="border rounded-l-sm hover:cursor-pointer">
              <TabsTrigger
                value="month"
                className={`shadow-none hover:bg-gray-100 h-10 w-10 px-7 py-1 rounded-l-sm  hover:cursor-pointer ${
                  showCustomTab ? "" : ""
                }`}
              >
                Month
              </TabsTrigger>
            </div>
          </div>
          <div
            className="border hover:cursor-pointer"
            onClick={() => setShowCustomTab(false)}
          >
            <TabsTrigger
              value="year"
              className={`shadow-none h-10 w-10 hover:bg-gray-100 px-7 py-1  rounded-r-sm hover:cursor-pointer`}
            >
              Year
            </TabsTrigger>
          </div>
          {closeCustomTab && (
            <div className="border rounded-r-sm hover:cursor-pointer">
              <TabsTrigger
                value="custom"
                className={
                  "shadow-none h-10 w-10 hover:bg-gray-100 px-9 py-1  rounded-r-sm hover:cursor-pointer"
                }
              >
                Custom
              </TabsTrigger>
            </div>
          )}
        </TabsList>

        {/* {month} */}
        <TabsContent value="month">
          <Tabs defaultValue="calendar" className="w-full relative shadow-none">
            {!showCustomTab && (
              <TabsList
                className={`absolute top-0  bg-white shadow-none border-gray-300 rounded-sm ${
                  closeCustomTab ? "right-51" : "right-32"
                }`}
              >
                <div className="border rounded-l-sm hover:cursor-pointer">
                  <TabsTrigger
                    value="calendar"
                    className={
                      "shadow-none h-10 w-10 px-2 py-1 hover:bg-gray-100 rounded-l-sm  hover:cursor-pointer"
                    }
                    onClick={() => setCloseCustomTab(true)}
                  >
                    <Icon
                      icon="simple-line-icons:calender"
                      width="30"
                      height="28"
                    />
                  </TabsTrigger>
                </div>
                <div className="border">
                  <TabsTrigger
                    value="barchart"
                    className={
                      "shadow-none h-10 w-10 px-2 py-1 hover:bg-gray-100 hover:cursor-pointer"
                    }
                    onClick={() => setCloseCustomTab(false)}
                  >
                    <Icon
                      icon="heroicons:chart-bar-20-solid"
                      width="20"
                      height="20"
                    />
                  </TabsTrigger>
                </div>
                <div className="border rounded-r-sm ">
                  <TabsTrigger
                    value="lineChart"
                    className={
                      "shadow-none h-10 rounded-r-sm w-10 hover:bg-gray-100 px-2 py-1 hover:cursor-pointer"
                    }
                    onClick={() => setCloseCustomTab(false)}
                  >
                    <Icon icon="mynaui:chart-line" width="24" height="24" />
                  </TabsTrigger>
                </div>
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
              className={"border-none"}
            />

            {/* {calendar} */}
            {!showCustomTab && (
              <TabsContent value="calendar">
                {/* <Button
                  onClick={() => setShowCustomTab(true)}
                  className="absolute top-0 bg-white hover:bg-gray-100 hover:cursor-pointer rounded-sm right-0 border h-10 dark:bg-gray-800 text-gray-500 dark:text-white "
                >
                  Custom
                </Button> */}
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                  }}
                  classNames={{
                    month_caption: "hidden",
                    button_next: "hidden",
                    button_previous: "hidden",
                  }}
                  month={date}
                  onMonthChange={(m) => {
                    setDate(m);
                    handleMonChange(m);
                  }}
                  className="w-full mx-auto "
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
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <Bar
                    dataKey="consumption"
                    fill="#22d3ee"
                    radius={4}
                    className="w-full"
                  >
                    <LabelList
                      dataKey="consumption"
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                    />
                  </Bar>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </TabsContent>

            {/* {linechart} */}
            <TabsContent value="lineChart" className="w-full">
              <ChartContainer
                config={chartConfig}
                className="h-[400px] w-full border border-gray-200 px-3"
              >
                <LineChart
                  accessibilityLayer
                  data={monthStart}
                  margin={{ top: 25, right: 25, left: 25, bottom: 60 }}
                >
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <Line
                    dataKey="consumption"
                    fill="#00ffeb"
                    strokeWidth={2}
                    radius={4}
                    stroke="#00cfe8"
                  >
                    <LabelList
                      dataKey="consumption"
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                    />
                  </Line>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
            </TabsContent>

            {showCustomTab && (
              <TabsList
                className={"bg-white dark:bg-black/1 text-black w-full"}
              >
                <Button className="absolute top-0 rounded-sm border border-gray-200 h-10 right-0 bg-cyan-50 hover:bg-cyan-200 text-cyan-500 hover:text-cyan-600">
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
              <TabsList
                className={`absolute top-0  bg-white shadow-none border-gray-300 rounded-sm ${
                  closeCustomTab ? "right-51" : "right-32"
                }`}
              >
                <div className="border rounded-l-sm hover:cursor-pointer">
                  <TabsTrigger
                    value="calendar"
                    className={
                      "shadow-none h-10 w-10 px-2 py-1 hover:bg-gray-100 rounded-l-sm  hover:cursor-pointer"
                    }
                    onClick={() => setCloseCustomTab(true)}
                  >
                    <Icon
                      icon="simple-line-icons:calender"
                      width="30"
                      height="28"
                    />
                  </TabsTrigger>
                </div>
                <div className="border">
                  <TabsTrigger
                    value="barChart"
                    className={
                      "shadow-none h-10 w-10 px-2 py-1 hover:bg-gray-100 hover:cursor-pointer"
                    }
                    onClick={() => setCloseCustomTab(false)}
                  >
                    <Icon
                      icon="heroicons:chart-bar-20-solid"
                      width="20"
                      height="20"
                    />
                  </TabsTrigger>
                </div>
                <div className="border rounded-r-sm ">
                  <TabsTrigger
                    value="lineChart"
                    className={
                      "shadow-none h-10 rounded-r-sm w-10 hover:bg-gray-100 px-2 py-1 hover:cursor-pointer"
                    }
                    onClick={() => setCloseCustomTab(false)}
                  >
                    <Icon icon="mynaui:chart-line" width="24" height="24" />
                  </TabsTrigger>
                </div>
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
              <TabsContent value="calendar" className="mt-5 relative">
                <div className=" w-full relative">
                  <div>
                    <div className="grid grid-cols-4 border border-gray-200 h-full ">
                      {/* {yearData?.events?.map((item, i) => (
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
                      ))} */}
                      {monthName?.map((item, i) => (
                        <div>
                          <Card
                            key={i}
                            className={
                              "border-r rounded-none shadow-none px-2 h-25"
                            }
                          >
                            <CardDescription className={"text-black"}>
                              <p>{item}</p>
                            </CardDescription>
                          </Card>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-4 absolute w-full top-0 mt-0 left-3">
                      {yearData?.events?.map((item, i) => (
                        <div key={i} className="h-25">
                          <p className="bg-cyan-500 text-white w-[90%] py-1 text-sm px-4 rounded mt-14">
                            {item.title} L
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            )}

            {/* {BarChart} */}
            <TabsContent value="barChart" className="w-full border px-3">
              <ChartContainer config={chartConfig} className="w-full h-[400px]">
                <BarChart
                  accessibilityLayer
                  data={yearStart}
                  margin={{ top: 25, right: 30, left: 25, bottom: 60 }}
                >
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <Bar
                    dataKey="consumption"
                    fill="#22d3ee"
                    radius={4}
                    className="w-full"
                  >
                    <LabelList
                      dataKey="consumption"
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                    />
                  </Bar>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </TabsContent>

            {/* {lineChart} */}
            <TabsContent value="lineChart" className="w-full  border px-3">
              <ChartContainer config={chartConfig} className="h-[400px] w-full">
                <LineChart
                  accessibilityLayer
                  data={yearStart}
                  margin={{ top: 25, right: 25, left: 25, bottom: 60 }}
                >
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <Line
                    dataKey="consumption"
                    fill="#00ffeb"
                    strokeWidth={2}
                    radius={4}
                    stroke="#00cfe8"
                  >
                    <LabelList
                      dataKey="consumption"
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                    />
                  </Line>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
            </TabsContent>

            {showCustomTab && (
              <TabsList
                className={"bg-white dark:bg-black/1 text-black w-full"}
              >
                <Button className="absolute top-0 rounded-sm border border-gray-200 h-10 right-0 bg-cyan-50 hover:bg-cyan-200 text-cyan-500 hover:text-cyan-600">
                  Custom
                </Button>
                <CustomCalender />
              </TabsList>
            )}
          </Tabs>
        </TabsContent>

        <TabsContent value="custom" className="pt-14">
          <CustomCalender />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Page;

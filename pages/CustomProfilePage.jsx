"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import axios from "axios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Bar,
  BarChart,
  LineChart,
  LabelList,
  Line,
  YAxis,
  XAxis,
} from "recharts";
import { Icon } from "@iconify/react";
import CustomCalender from "@/components/CustomCalender";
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
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardDescription } from "@/components/ui/card";
import { TOKEN_KEY, getHeaders, PUBLIC_ENDPOINT } from "@/utils/constants";

const CustomProf = () => {
  const [date, setDate] = useState(new Date());
  const [monthData, setMonth] = useState(null);
  const [yearData, setYear] = useState(null);
  const [meterProfile, setMeterProfile] = useState(null);
  const [showCustomTab, setShowCustomTab] = useState(false);
  const [yearOfYear, setYearOfYear] = useState(2025);
  const [closeCustomTab, setCloseCustomTab] = useState(false);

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
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/profile/list?page=1&size=1000`,
          {
            headers: getHeaders(token),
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
        const token = localStorage.getItem(TOKEN_KEY);

        const profileId = meterProfile?.data
          ?.map((item) => item.profileId)
          .join(",");

        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/taggedProfile/usage/monthly?profileId=32&month=${monthFormat}&year=${yearFormat}`,
          {
            headers: getHeaders(token),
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
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/taggedProfile/usage/yearly?profileId=32&year=${yearOfYear}`,
          {
            headers: getHeaders(token),
          }
        );
        setYear(response.data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchData();
  }, [yearOfYear]);

  const handleLeftYear = () => {
    if (yearOfYear === 2025) return;
    setYearOfYear(yearOfYear + 1);
  };
  const handleRightYear = () => {
    if (yearOfYear === 2022) return;
    setYearOfYear(yearOfYear - 1);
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

  const eventsByDate = useMemo(() => {
    return monthData?.events?.reduce((acc, item) => {
      const dayNumber = new Date(item.start).getDate();
      acc[dayNumber] = item.title;
      return acc;
    }, {});
  }, [monthData]);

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
    <div className="w-full mt-6 max-w-7xl min-h-150 mx-auto overflow-auto border border-gray-200 p-7 rounded-md">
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
              className={
                "shadow-none h-10 w-10 hover:bg-gray-100 px-7 py-1  rounded-r-sm hover:cursor-pointer"
              }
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
            <div className="flex gap-3">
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
                  // handleMonChange(m);
                }}
                className={"border-none"}
              />
              <Select>
                <SelectTrigger className="w-[180px] hover:cursor-pointer">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {meterProfile?.data?.map((item, i) => (
                      <SelectItem key={i}>{item.profileName}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* {calendar} */}
            {!showCustomTab && (
              <TabsContent value="calendar">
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
                    // handleMonChange(m);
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
              {monthData?.events === null ? (
                <div className="flex items-center justify-center border h-100">
                  <p>No Events Found In This Month</p>
                </div>
              ) : (
                <ChartContainer
                  config={chartConfig}
                  className="w-full h-[400px] border border-gray-200"
                >
                  <BarChart
                    accessibilityLayer
                    data={monthStart}
                    margin={{ top: 25, right: 25, left: 25, bottom: 25 }}
                  >
                    <XAxis
                      dataKey="start"
                      stroke="#6b7280"
                      textAnchor="end"
                      dy={10}
                    />
                    <YAxis
                      dataKey="consumption"
                      stroke="#6b7280"
                      label={{
                        value: "Consumption (L)",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <Bar dataKey="consumption" fill="#22d3ee" radius={4}>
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
              )}
            </TabsContent>

            {/* {linechart} */}
            <TabsContent value="lineChart" className="w-full">
              {monthData?.events === null ? (
                <div className="flex items-center justify-center border h-100">
                  <p>No Events Found In This Month</p>
                </div>
              ) : (
                <ChartContainer
                  config={chartConfig}
                  className="h-[400px] w-full border border-gray-200"
                >
                  <LineChart
                    accessibilityLayer
                    data={monthStart}
                    margin={{ top: 25, right: 25, left: 25, bottom: 25 }}
                  >
                    <XAxis
                      dataKey="start"
                      stroke="#6b7280"
                      textAnchor="end"
                      dy={10}
                      dx={5}
                    />
                    <YAxis
                      dataKey="consumption"
                      stroke="#6b7280"
                      label={{
                        value: "Consumption (L)",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <Line
                      dataKey="consumption"
                      fill="#00ffeb"
                      strokeWidth={2}
                      radius={4}
                      stroke="#00cfe8"
                      type={"monotone"}
                      dot={false}
                    >
                      <LabelList
                        dataKey="consumption"
                        position="top"
                        offset={12}
                        className="fill-foreground"
                        fontSize={12}
                        content={({ x, y, value }) => (
                          <g>
                            <rect
                              x={x - 19}
                              y={y - 20}
                              width={40}
                              height={20}
                              fill="#00cfe8"
                              rx={8}
                            />
                            <text
                              x={x + 0}
                              y={y - 5}
                              fill="white"
                              fontSize={12}
                              textAnchor="middle"
                            >
                              {value}
                            </text>
                          </g>
                        )}
                      />
                    </Line>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </LineChart>
                </ChartContainer>
              )}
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
            <div className="flex gap-4">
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
              <Select>
                <SelectTrigger className="w-[180px] mt-3 hover:cursor-pointer">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {meterProfile?.data?.map((item, i) => (
                      <SelectItem key={i}>{item.profileName}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* {calendar} */}
            {!showCustomTab && (
              <TabsContent value="calendar" className="mt-5 relative">
                <div className=" w-full relative">
                  <div>
                    <div className="grid grid-cols-4 border border-gray-200 h-full ">
                      {monthName?.map((item, i) => (
                        <div key={i}>
                          <Card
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
                        <div key={i} className="h-24">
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
            <TabsContent value="barChart" className="w-full border px-3 mt-3">
              {yearData?.events === null ? (
                <div className="flex items-center justify-center  h-100">
                  <p>No Events Found In This Year</p>
                </div>
              ) : (
                <ChartContainer
                  config={chartConfig}
                  className="w-full h-[400px]"
                >
                  <BarChart
                    accessibilityLayer
                    data={yearStart}
                    margin={{ top: 25, right: 25, left: 25, bottom: 25 }}
                  >
                    <XAxis dataKey="start" stroke="#6b7280" />
                    <YAxis
                      dataKey="consumption"
                      stroke="#6b7280"
                      label={{
                        value: "Consumption (L)",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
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
              )}
            </TabsContent>

            {/* {lineChart} */}
            <TabsContent value="lineChart" className="w-full border px-3 mt-3">
              {yearData?.events === null ? (
                <div className="flex items-center justify-center h-100">
                  <p>No Events Found In This Year</p>
                </div>
              ) : (
                <ChartContainer
                  config={chartConfig}
                  className=" h-[400px] w-full"
                >
                  <LineChart
                    accessibilityLayer
                    data={yearStart}
                    margin={{ top: 25, right: 25, left: 25, bottom: 25 }}
                  >
                    <XAxis dataKey="start" stroke="#6b7280" />
                    <YAxis
                      dataKey="consumption"
                      stroke="#6b7280"
                      label={{
                        value: "Consumption (L)",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <Line
                      dataKey="consumption"
                      fill="#00ffeb"
                      type={"monotone"}
                      dot={false}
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
                        content={({ x, y, value }) => (
                          <g>
                            <rect
                              x={x - 19}
                              y={y - 20}
                              width={40}
                              height={20}
                              fill="#00cfe8"
                              rx={8}
                            />
                            <text
                              x={x + 0}
                              y={y - 5}
                              fill="white"
                              fontSize={12}
                              textAnchor="middle"
                            >
                              {value}
                            </text>
                          </g>
                        )}
                      />
                    </Line>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </LineChart>
                </ChartContainer>
              )}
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

        <TabsContent value="custom" className="pt-14">
          <CustomCalender />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CustomProf;

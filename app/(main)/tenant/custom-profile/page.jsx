"use client";
import React, { useEffect, useMemo, useState } from "react";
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
  SelectLabel,
} from "@/components/ui/select";

const Page = () => {
  const [date, setDate] = useState(new Date());
  const [monthData, setMonth] = useState(null);
  const [yearData, setYear] = useState(null);
  const [meterProfile, setMeterProfile] = useState(null);
  const [open, setOpen] = useState(false);
  const [formattedDate, setFormattedDate] = useState("10/2025");
  const [showCustomTab, setShowCustomTab] = useState(false);
  const [yearOfYear, setYearOfYear] = useState(2025);
  const [closeCustomTab, setCloseCustomTab] = useState(false);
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
          `${apiEndpointTC}/api/v1/tc/taggedProfile/usage/yearly?profileId=32&year=${yearOfYear}`,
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
      setFormattedDate(formatted);
      setOpen(false);
    }
  };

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
    start: item.start,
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
  console.log(eventsByDate, "evnets");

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
  // return (
  //   <div className="w-full">
  //     <Tabs defaultValue="month" className="w-full">
  //       <TabsList>
  //         <TabsTrigger value="month">Month</TabsTrigger>
  //         <TabsTrigger value="year">Year</TabsTrigger>
  //       </TabsList>

  //       {/* {month} */}
  //       <TabsContent value="month">
  //         <Tabs defaultValue="calendar" className="w-full">
  //           <TabsList>
  //             <TabsTrigger value="calendar">Calendar</TabsTrigger>
  //             <TabsTrigger value="barchart">BarChart</TabsTrigger>
  //             <TabsTrigger value="lineChart">LineChart</TabsTrigger>
  //           </TabsList>
  //           <div className="flex gap-5">
  //             <Popover open={open} onOpenChange={setOpen}>
  //               <PopoverTrigger asChild>
  //                 <Button
  //                   variant="outline"
  //                   id="date"
  //                   className="w-48 justify-between font-normal"
  //                 >
  //                   {formattedDate || "Select date"}
  //                   {/* <ChevronDownIcon /> */}
  //                 </Button>
  //               </PopoverTrigger>
  //               <PopoverContent
  //                 className="w-auto overflow-hidden p-0"
  //                 align="start"
  //               >
  //                 <Calendar
  //                   mode="single"
  //                   selected={date}
  //                   captionLayout="dropdown"
  //                   onSelect={handleSelect}
  //                 />
  //               </PopoverContent>
  //             </Popover>
  //             <Select>
  //               <SelectTrigger className="w-[280px]">
  //                 <SelectValue placeholder="Select a Meter Profiles" />
  //               </SelectTrigger>
  //               <SelectContent>
  //                 {meterProfile?.data?.map((item, i) => (
  //                   <div key={i}>
  //                     <SelectGroup>
  //                       <SelectItem value="est">{item.profileName}</SelectItem>
  //                     </SelectGroup>
  //                   </div>
  //                 ))}
  //               </SelectContent>
  //             </Select>
  //           </div>

  //           {/* {calendar} */}
  //           <TabsContent value="calendar">
  //             <div className="relative">
  //               <Calendar
  //                 mode="single"
  //                 selected={date}
  //                 onSelect={setDate}
  //                 className="rounded-lg border w-[900px] border-gray-300"
  //                 buttonVariant="ghost"
  //               />
  //               <div className="absolute justify-between w-[900px] grid grid-cols-7 mt-5 bottom-0 px-10 ">
  //                 {monthData?.events?.map((item, i) => (
  //                   <div
  //                     key={i}
  //                     className="border border-gray-300 px-3 py-1 w-22 text-center mt-27 gap-5 bg-cyan-500 text-white rounded-md"
  //                   >
  //                     <p>{item.title} L</p>
  //                   </div>
  //                 ))}
  //               </div>
  //             </div>
  //           </TabsContent>
  //           {/* {barchart} */}
  //           <TabsContent
  //             value="barchart"
  //             className="w-full border border-gray-300"
  //           >
  //             <ChartContainer config={chartConfig} className=" w-full">
  //               <p className="text-lg font-bold p-3">BarChart</p>
  //               <BarChart accessibilityLayer data={monthStart}>
  //                 <XAxis dataKey="start" stroke="#6b7280" />
  //                 <Bar
  //                   dataKey="value"
  //                   fill="var(--color-desktop)"
  //                   radius={4}
  //                   className="w-full"
  //                 />
  //                 <ChartTooltip content={<ChartTooltipContent />} />
  //               </BarChart>
  //             </ChartContainer>
  //           </TabsContent>

  //           {/* {linechart} */}
  //           <TabsContent
  //             value="lineChart"
  //             className="w-full border border-gray-300"
  //           >
  //             <ChartContainer
  //               config={chartConfig}
  //               className="min-h-[500px] w-full"
  //             >
  //               <p className="text-lg font-bold p-3">LineChart</p>
  //               <LineChart accessibilityLayer data={monthStart}>
  //                 <XAxis
  //                   dataKey="start"
  //                   tickFormatter={(date) =>
  //                     new Date(date).toLocaleString("en", { month: "short" })
  //                   }
  //                   stroke="#6b7280"
  //                 />
  //                 <Line
  //                   dataKey="value"
  //                   fill="var(--color-desktop)"
  //                   radius={4}
  //                 />
  //                 <ChartTooltip content={<ChartTooltipContent />} />
  //               </LineChart>
  //             </ChartContainer>
  //           </TabsContent>
  //         </Tabs>
  //       </TabsContent>

  //       {/* {year} */}
  //       <TabsContent value="year">
  //         <Tabs defaultValue="calendar" className="w-full">
  //           <TabsList>
  //             <TabsTrigger value="calendar">Calendar</TabsTrigger>
  //             <TabsTrigger value="barChart">BarChart</TabsTrigger>
  //             <TabsTrigger value="lineChart">LineChart</TabsTrigger>
  //           </TabsList>
  //           <div className="flex gap-5">
  //             <Popover open={open} onOpenChange={setOpen}>
  //               <PopoverTrigger asChild>
  //                 <Button
  //                   variant="outline"
  //                   id="date"
  //                   className="w-48 justify-between font-normal"
  //                 >
  //                   {formattedDate || "Select date"}
  //                   {/* <ChevronDownIcon /> */}
  //                 </Button>
  //               </PopoverTrigger>
  //               <PopoverContent
  //                 className="w-auto overflow-hidden p-0"
  //                 align="start"
  //               >
  //                 <Calendar
  //                   mode="single"
  //                   selected={date}
  //                   captionLayout="dropdown"
  //                   onSelect={handleSelect}
  //                 />
  //               </PopoverContent>
  //             </Popover>
  //             <Select>
  //               <SelectTrigger className="w-[280px]">
  //                 <SelectValue placeholder="Select a Meter Profiles" />
  //               </SelectTrigger>
  //               <SelectContent>
  //                 {meterProfile?.data?.map((item, i) => (
  //                   <div key={i}>
  //                     <SelectGroup>
  //                       <SelectItem value="est">{item.profileName}</SelectItem>
  //                     </SelectGroup>
  //                   </div>
  //                 ))}
  //               </SelectContent>
  //             </Select>
  //           </div>

  //           {/* {calendar} */}
  //           <TabsContent value="calendar" className="relative">
  //             <div className=" w-full relative">
  //               {yearData?.events === null ? (
  //                 "No Events In This Year"
  //               ) : (
  //                 <div className="grid grid-cols-4 border border-gray-200 h-full">
  //                   {yearData?.events?.map((item, i) => (
  //                     <div
  //                       key={i}
  //                       className="border border-gray-300 w-full text-center p-5"
  //                     >
  //                       <p>{item.start}</p>
  //                       <p className="bg-cyan-500 text-white mt-4">
  //                         {item.title} L
  //                       </p>
  //                     </div>
  //                   ))}
  //                 </div>
  //               )}
  //             </div>
  //           </TabsContent>

  //           {/* {BarChart} */}
  //           <TabsContent
  //             value="barChart"
  //             className="w-full border border-gray-300"
  //           >
  //             <ChartContainer config={chartConfig} className="w-full">
  //               <p className="text-lg font-bold p-3">BarChart</p>
  //               <BarChart accessibilityLayer data={yearStart}>
  //                 <XAxis
  //                   dataKey="start"
  //                   tickFormatter={(date) =>
  //                     new Date(date).toLocaleString("en", { month: "short" })
  //                   }
  //                   stroke="#6b7280"
  //                 />
  //                 <Bar
  //                   dataKey="value"
  //                   fill="var(--color-desktop)"
  //                   radius={4}
  //                   className="w-full"
  //                 />
  //                 <ChartTooltip content={<ChartTooltipContent />} />
  //               </BarChart>
  //             </ChartContainer>
  //           </TabsContent>

  //           {/* {lineChart} */}
  //           <TabsContent
  //             value="lineChart"
  //             className="w-full border border-gray-300"
  //           >
  //             <ChartContainer
  //               config={chartConfig}
  //               className="min-h-[500px] w-full"
  //             >
  //               <p className="text-lg font-bold p-3">LineChart</p>
  //               <LineChart accessibilityLayer data={yearStart}>
  //                 <XAxis
  //                   dataKey="start"
  //                   tickFormatter={(date) =>
  //                     new Date(date).toLocaleString("en", { month: "short" })
  //                   }
  //                   stroke="#6b7280"
  //                 />
  //                 <Line
  //                   dataKey="value"
  //                   fill="var(--color-desktop)"
  //                   radius={4}
  //                 />
  //                 <ChartTooltip content={<ChartTooltipContent />} />
  //               </LineChart>
  //             </ChartContainer>
  //           </TabsContent>
  //         </Tabs>
  //       </TabsContent>
  //     </Tabs>
  //   </div>
  // );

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
                  handleMonChange(m);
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
                  <XAxis
                    dataKey="start"
                    // tickFormatter={(date) =>
                    //   new Date(date).toLocaleString("en", { month: "short" })
                    // }
                    stroke="#6b7280"
                  />
                  <Bar
                    dataKey="value"
                    fill="#22d3ee"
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
                    fill="#00ffeb"
                    strokeWidth={2}
                    radius={4}
                    stroke="#00cfe8"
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
              <TabsContent value="calendar" className="mt-18">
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
            )}

            {/* {BarChart} */}
            <TabsContent value="barChart" className="w-full border px-3 mt-3">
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
                    fill="#22d3ee"
                    radius={4}
                    className="w-full"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </TabsContent>

            {/* {lineChart} */}
            <TabsContent value="lineChart" className="w-full border px-3 mt-3">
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
                    fill="#00ffeb"
                    strokeWidth={2}
                    radius={4}
                    stroke="#00cfe8"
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

        <TabsContent value="custom" className="pt-14">
          <CustomCalender />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Page;

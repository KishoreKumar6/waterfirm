"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { XAxis, LineChart, LabelList, Line, YAxis } from "recharts";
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
import { Icon } from "@iconify/react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import moment from "moment";
import { getHeaders, TOKEN_KEY, monthNameChart } from "@/utils/constants";
import TenantHomeHero from "./TenantHomeHero";
const Tenant = () => {
  const [data, setData] = useState(null);
  const [month, setMonth] = useState(null);
  const [monthState, setMonthState] = useState("");
  const [year, setYear] = useState(null);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(undefined);
  const [formattedDate, setFormattedDate] = useState("October 2025");
  const [apiMonth, setApiMonth] = useState("10/2025");
  const PUBLIC_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;
  const formattedStartDate = new Date().toLocaleDateString("en-US", {
    month: "2-digit",
    year: "numeric",
  });
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);
        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/tenant/usageWithBillValue`,
          {
            headers: getHeaders(token),
          }
        );
        setData(response.data);
      } catch (err) {
        toast.error("Failed to fetch data");
      }
    };

    fetchData();
  }, []);
  // {monthly}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);
        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/tenant/twoMonths?startDate=${formattedStartDate}&endDate=${apiMonth}`,
          {
            headers: getHeaders(token),
          }
        );
        let prevMonthSeries = response?.data?.events
          ?.filter((item, idx) => {
            let d = new Date(item.start);
            if (d.getMonth() !== Number(apiMonth?.split("/")?.[0]) - 1) {
              console.log("matched prev");
              return true;
            }
          })
          .map((it, idx) => {
            return Number(it.title);
          });
        let currMonthSeries = response?.data?.events
          ?.filter((item, idx) => {
            let d = new Date(item.start);
            if (d.getMonth() === Number(apiMonth?.split("/")?.[0]) - 1) {
              console.log("matched curr");
              return true;
            }
          })
          .map((it, idx) => {
            return Number(it.title);
          });
        console.log("series: ", prevMonthSeries, currMonthSeries);
        const maxLength = Math.max(
          prevMonthSeries.length,
          currMonthSeries.length
        );
        console.log(
          "prev month",
          moment.months(Number(apiMonth?.split("/")?.[0]) - 1)
        );
        console.log(
          "prev month",
          moment.months(Number(formattedStartDate?.split("/")?.[0]) - 1)
        );
        const prevMonthName = moment(formattedStartDate, "MM/YYYY").format(
          "MMMM"
        );
        const currMonthName = moment(apiMonth, "MM/YYYY").format("MMMM");
        const mergedChartData = Array.from({ length: maxLength }, (_, i) => {
          const entry = { start: i + 1 };
          if (prevMonthSeries[i] !== undefined) {
            entry[prevMonthName] = prevMonthSeries[i];
          }
          if (currMonthSeries[i] !== undefined) {
            entry[currMonthName] = currMonthSeries[i];
          }
          return entry;
        });
        console.log("merged", mergedChartData);
        setMonth(mergedChartData);
      } catch (err) {
        toast.error("Failed to fetch data");
      }
    };
    fetchData();
  }, [apiMonth, formattedStartDate]);
  // {yearly}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/tenant/twoYears`,
          {
            headers: getHeaders(token),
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
    if (!newDate) return;
    const uiFormat = newDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    const apiFormat = newDate.toLocaleDateString("en-US", {
      month: "2-digit",
      year: "numeric",
    });
    setFormattedDate(uiFormat);
    setApiMonth(apiFormat);
    setDate(newDate);
    setOpen(false);
    handleMonChange(newDate);
  };
  // const days = Array.from({ length: 31 }, (_, i) => i + 1);
  // const monthData = days.map((day) => {
  //   const event = month?.events?.find(
  //     (item) => Number(item.start.slice(8, 10)) === day
  //   );
  //   return {
  //     start: day,
  //     end: event?.end,
  //     value: Number(event?.title),
  //     consumption: event?.title,
  //   };
  // });
  const yearData = year?.events?.PreviousYear?.map((item) => ({
    start: monthNameChart.monthNameHalf,
    2024: Number(item.title),
  }));
  return (
    <div className="mt-3 lg:mt-3 ">
      {/* {Body} */}
      <div className="w-full">
        <TenantHomeHero data={data} />
        {/* {monthly consumption} */}
        <div className="max-w-7xl mx-auto relative ">
          <div className=" border border-gray-200 dark:border-gray-700 rounded-md">
            <div className="flex justify-between border-b dark:border-gray-700 border-gray-200 py-7 px-5">
              <p className="text-xl">Monthly Consumption</p>
            </div>
            <div className="px-5 py-3 pb-4 overflow-auto">
              <div className="flex justify-between mt-3 min-w-[800px] scrollbar-thin">
                <p className="text-[18px] px-1">Nov 2025</p>
                <div className="flex flex-col gap-0">
                  <Label htmlFor="date" className="px-1 text-xs text-gray-500">
                    Compare with
                  </Label>
                  <div className="flex gap-3">
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          id="date"
                          className="w-48 justify-between font-normal rounded-md border border-gray-300 dark:border-gray-700"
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
                          month={monthState}
                          captionLayout="dropdown"
                          onSelect={handleSelect}
                          onMonthChange={(m) => {
                            setMonthState(m);
                            // handleMonChange(m);
                            const uiFormat = m.toLocaleDateString("en-US", {
                              month: "long",
                              year: "numeric",
                            });
                            const apiFormat = m.toLocaleDateString("en-US", {
                              month: "2-digit",
                              year: "numeric",
                            });
                            setFormattedDate(uiFormat);
                            setApiMonth(apiFormat);
                          }}
                          classNames={{
                            table: "hidden",
                            weekdays: "hidden",
                            week: "hidden",
                          }}
                          className="mt-3 border-none"
                        />
                      </PopoverContent>
                    </Popover>
                    <Tooltip>
                      <TooltipTrigger asChild className="cursor-pointer">
                        <Icon
                          icon="gridicons:notice-outline"
                          width="20"
                          height="20"
                          className="mt-2 text-gray-500"
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Select month for compare to actual month</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              </div>
              <ChartContainer
                config={chartConfig}
                className="h-[400px] lg:w-full min-w-[900px]"
              >
                <LineChart
                  accessibilityLayers
                  data={month}
                  margin={{ top: 25, right: 55, left: 10, bottom: 20 }}
                >
                  <XAxis dataKey="start" stroke="#6b7280" />
                  <YAxis
                    stroke="#6b7280"
                    label={{
                      value: "Consumption (L)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Line
                    dataKey={moment(formattedStartDate, "MM/YYYY").format(
                      "MMMM"
                    )}
                    type="monotone"
                    fill="var(--color-desktop)"
                    radius={4}
                    strokeWidth={3}
                    stroke="#00cfe8"
                    dot={false}
                  >
                    <LabelList
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                      content={({ x, y, value }) => (
                        <g>
                          <rect
                            x={x - 0}
                            y={y - 20}
                            width={20}
                            height={20}
                            fill="#00cfe8"
                            rx={8}
                          />
                          <text
                            x={x + 9}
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
                  <Line
                    dataKey={moment(apiMonth, "MM/YYYY").format("MMMM")}
                    type="monotone"
                    strokeWidth={2}
                    stroke="#f88b05"
                    dot={false}
                  >
                    <LabelList
                      position="top"
                      offset={12}
                      className="fill-foreground"
                      fontSize={12}
                      content={({ x, y, value }) => (
                        <g>
                          <rect
                            x={x - 0}
                            y={y - 20}
                            width={40}
                            height={20}
                            fill="orange"
                            rx={4}
                          />
                          <text
                            x={x + 20}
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
              <div className="flex text-xs justify-center gap-6">
                <div className="flex gap-2">
                  <div className="bg-cyan-500 w-2 h-2 rounded-full mt-1"></div>
                  <p>November - 2025</p>
                </div>
                <div className="flex gap-2">
                  <div className="bg-orange-500 w-2 h-2 rounded-full mt-1"></div>
                  <p>{formattedDate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* {Yearly Consumption} */}
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className=" border dark:border-gray-700 border-gray-200 mt-5 pb-3 rounded-md  min-w-[800px]">
            <div className="flex justify-between border-b dark:border-gray-700 border-gray-200 pb-3">
              <p className="text-lg px-5 py-3 mt-4">Yearly Consumption</p>
            </div>
            <ChartContainer
              config={chartConfig}
              className="h-[400px] w-full min-w-[770px}"
            >
              <LineChart
                accessibilityLayer
                data={yearData}
                margin={{ top: 25, right: 55, left: 25, bottom: 20 }}
              >
                <XAxis dataKey="start" stroke="#6b7280" />
                <YAxis
                  stroke="#6b7280"
                  label={{
                    value: "Consumption (L)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Line
                  dataKey="2024"
                  fill="var(--color-desktop)"
                  radius={4}
                  type="monotone"
                  strokeWidth={3}
                  stroke="#f88b05"
                  dot={false}
                >
                  <LabelList
                    position="top"
                    offset={12}
                    className="fill-foreground"
                    fontSize={12}
                    viewBox={{}}
                    content={({ x, y, value }) => (
                      <g>
                        <rect
                          x={x - 0}
                          y={y - 20}
                          width={40}
                          height={20}
                          fill="orange"
                          rx={4}
                        />
                        <text
                          x={x + 20}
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
            <div className="flex text-xs justify-center gap-6">
              <div className="flex gap-2">
                <div className="bg-cyan-500 w-2 h-2 rounded-full mt-1"></div>
                <p>2025</p>
              </div>
              <div className="flex gap-2">
                <div className="bg-orange-500 w-2 h-2 rounded-full mt-1"></div>
                <p>2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Tenant;

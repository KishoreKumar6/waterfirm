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
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip,
} from "@/components/ui/chart";
import CustomCalender from "@/components/CustomCalender";
import { Icon } from "@iconify/react";
import { TOKEN_KEY, getHeaders } from "@/utils/constants";

const MonthChart = ({ setCloseCustomTab, showCustomTab, closeCustomTab }) => {
  const [date, setDate] = useState(new Date());
  const [monthData, setMonth] = useState(null);
  const PUBLIC_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;
  const monthFormat = date?.toLocaleDateString("en-US", {
    month: "numeric",
  });
  const yearFormat = date?.toLocaleDateString("en-US", {
    year: "numeric",
  });

  // {monthly}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem(TOKEN_KEY);

        const response = await axios.get(
          `${PUBLIC_ENDPOINT}/api/v1/tc/tenant/consumption/monthly?month=${monthFormat}&year=${yearFormat}`,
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
  }, [monthFormat, yearFormat]);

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

  const eventsByDate = useMemo(() => {
    return monthData?.events?.reduce((acc, item) => {
      const dayNumber = new Date(item.start).getDate();
      acc[dayNumber] = item.title;
      return acc;
    }, {});
  }, [monthData]);

  return (
    <TabsContent value="month">
      <Tabs defaultValue="calendar" className="w-full relative shadow-none">
        {!showCustomTab && (
          <TabsList
            className={`absolute top-0  bg-white shadow-none dark:border-gray-700 border-gray-300 rounded-sm ${
              closeCustomTab ? "right-51" : "right-32"
            }`}
          >
            <div className="border dark:border-gray-700 rounded-l-sm hover:cursor-pointer">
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
            <div className="border dark:border-gray-700">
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
            <div className="border dark:border-gray-700 rounded-r-sm ">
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
            // handleMonChange(m);
          }}
          className={"border-none"}
        />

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
              className="w-full mx-auto dark:bg-[#1f1d36] dark:border-gray-700"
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
            <div className="flex items-center justify-center border dark:border-gray-700 h-100">
              <p>No Events Found In This Month</p>
            </div>
          ) : (
            <ChartContainer
              config={chartConfig}
              className=" w-full h-[400px] border dark:border-gray-700 border-gray-200"
            >
              <BarChart
                accessibilityLayer
                data={monthStart}
                margin={{ top: 25, right: 25, left: 25, bottom: 25 }}
              >
                {/* <Tooltip cursor={{ fill: "#6b7280" }} /> */}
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

        {/* {linechart} */}
        <TabsContent value="lineChart" className="w-full">
          {monthData?.events === null ? (
            <div className="flex items-center justify-center border dark:border-gray-700 h-100">
              <p>No Events Found In This Month</p>
            </div>
          ) : (
            <ChartContainer
              config={chartConfig}
              className="h-[400px] w-full border border-gray-200 dark:border-gray-700 px-3"
            >
              <LineChart
                accessibilityLayer
                data={monthStart}
                margin={{ top: 25, right: 25, left: 10, bottom: 25 }}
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
                          x={x - 16}
                          y={y - 20}
                          width={33}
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
          <TabsList className={"bg-white dark:bg-black/1 text-black w-full"}>
            <Button className="absolute top-0 rounded-sm border dark:border-gray-700 border-gray-200 h-10 right-0 bg-cyan-50 hover:bg-cyan-200 text-cyan-500 hover:text-cyan-600">
              Custom
            </Button>
            <CustomCalender />
          </TabsList>
        )}
      </Tabs>
    </TabsContent>
  );
};

export default MonthChart;

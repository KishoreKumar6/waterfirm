"use client";
import { Calendar } from "@/components/ui/calendar";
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

const CustomMonthChart = ({
  setCloseCustomTab,
  showCustomTab,
  closeCustomTab,
  date,
  setDate,
  meterProfile,
  eventsByDate,
  monthFormat,
  yearFormat,
  monthData,
  chartConfig,
  monthStart,
}) => {
  return (
    <TabsContent value="month">
      <Tabs defaultValue="calendar" className="w-full relative">
        {!showCustomTab && (
          <TabsList
            className={`absolute top-0  bg-white shadow-none dark:border-gray-700 border-gray-300 rounded-sm ${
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
          <TabsList className={"bg-white dark:bg-black/1 text-black w-full"}>
            <Button className="absolute top-4 right-0 bg-cyan-100 hover:bg-cyan-200 text-cyan-500 hover:text-cyan-600">
              Custom
            </Button>
            <CustomCalender />
          </TabsList>
        )}
      </Tabs>
    </TabsContent>
  );
};

export default CustomMonthChart;

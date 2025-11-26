"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Bar, BarChart, XAxis, LineChart, LabelList, Line } from "recharts";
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

const TenantHome = () => {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [month, setMonth] = useState(null);
  const [monthState, setMonthState] = useState("");
  const [year, setYear] = useState(null);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(undefined);
  const [one, setOne] = useState(null);
  const [formattedDate, setFormattedDate] = useState("October 2025");
  const [apiMonth, setApiMonth] = useState("10/2025");
  const apiEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT;
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  const formattedStartDate = new Date().toLocaleDateString("en-US", {
    month: "2-digit",
    year: "numeric",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/usageWithBillValue`,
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
        toast.error("Failed to fetch data");
      }
    };

    fetchData();
  }, []);

  // {monthly}
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/twoMonths?startDate=${formattedStartDate}&endDate=${apiMonth}`,
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        let prevMonthSeries = response?.data?.events
          ?.filter((item, idx) => {
            let d = new Date(item.start);

            console.log(
              "prev",
              "start",
              d.getMonth(),
              "moment",
              apiMonth?.split("/")?.[0] - 1
            );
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

            console.log(
              "curr month prev",
              "start",
              d.getMonth(),
              "moment",
              apiMonth?.split("/")?.[0] - 1
            );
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
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/twoYears`,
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

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const monthData = days.map((day) => {
    const event = month?.events?.find(
      (item) => Number(item.start.slice(8, 10)) === day
    );
    return {
      start: day,
      end: event?.end,
      value: Number(event?.title),
    };
  });

  const yearData = year?.events?.PreviousYear?.map((item) => ({
    start: [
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
    ],
    2024: Number(item.title),
  }));

  const handleMonChange = (newMonth) => {
    if (!newMonth) return;

    const startDate = newMonth.toLocaleDateString("en-US", {
      month: "2-digit",
      year: "numeric",
    });
    const endDate = formattedDate;
    fetch(
      `${apiEndpointTC}/api/v1/tc/tenant/twoMonths?startDate=${startDate}&endDate=${apiMonth}`,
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

  return (
    <div className="mt-3 lg:mt-3">
      {/* {Header} */}

      {/* {Body} */}
      <div className="w-full">
        <div className="py-5 gap-5 lg:flex max-w-7xl mx-auto justify-between">
          {/* {left} */}
          <div className="text-center md:flex justify-around w-full lg:w-4/5 py-5 border rounded-md border-gray-200">
            <div className="pb-5 px-4 relative">
              <h2 className="text-gray-400 ">Consumption Comparison</h2>
              <div className="flex mt-5 justify-between gap-8 ">
                <div>
                  <div className="flex gap-2 ">
                    <div className="bg-green-100 h-7 rounded-sm p-1">
                      <Icon
                        icon="line-md:speedometer-loop"
                        width="20"
                        height="18"
                        className=" text-green-500"
                      />
                    </div>
                    <p className="text-gray-500 text-sm mt-1">Current Month</p>
                  </div>
                  <p className="text-lg text-left mt-2">
                    {data?.currentBillValue?.billValue || "0"} L
                  </p>
                  <p className="text-sm text-gray-400 text-left mt-2">
                    {data?.currentBillValue?.billValue || "0"} INR
                  </p>
                </div>

                <div className="border-r ml-1 border-gray-300"></div>
                {/* <div className="">
                  <p className="absolute justify-center">vs</p>
                </div> */}
                <div>
                  <div className="flex gap-2">
                    <p className="text-gray-500 text-sm mt-1">Previous Month</p>
                    <div className="bg-red-100 h-7 rounded-sm p-1">
                      <Icon
                        icon="line-md:speedometer-loop"
                        width="20"
                        height="18"
                        className=" text-red-500"
                      />
                    </div>
                  </div>
                  <p className="text-lg  text-right mt-2">
                    {data?.previousMonthBillValue?.billValue || "0"} L
                  </p>
                  <p className="text-sm text-gray-400 text-right mt-2">
                    {data?.currentBillValue?.billValue || "0"} INR
                  </p>
                </div>
              </div>
              <div className="w-full bg-red-500 h-2.5 mt-3 rounded-full border-gray-300"></div>
            </div>
            <div className="border border-gray-100 hidden md:block"></div>
            <div className="text-center md:w-1/5 mt-7">
              <div className="flex justify-center ">
                <div className="bg-orange-100 px-3 py-3 rounded-full">
                  <Icon
                    icon="simple-line-icons:speedometer"
                    width="18"
                    height="18"
                    className="text-orange-500"
                  />
                </div>
              </div>
              <div className="mt-3">
                <p>{data?.todayAvg === null ? "0" : data?.totalAvg || "0"} L</p>
                <p className="text-gray-500 text-sm">Daily Average</p>
              </div>
            </div>
          </div>
          {/* <div className="border border-gray-200"></div> */}

          {/* {right} */}
          <div className="lg:w-[85%] w-full text-white border mt-5 pb-6 lg:pb-0 lg:mt-0 border-gray-200 bg-[#00cfe8] lg:p-5 p-3 rounded-md">
            <div className="flex justify-between">
              <div className="mt-7 lg:mt-4">
                <p className="text-xl font-semibold">
                  Flat & Floor No: {data?.flatNo}-{data?.floorNo}
                </p>
                <p className="text-sm">
                  Total of 0 meters has been installed in my property.
                </p>
              </div>
              <img
                src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/meter.png"
                className="w-30 h-30 -mt-4"
              />
            </div>
            <div className="grid md:grid-cols-1 mt-5 md:mt-0 lg:grid-cols-2 gap-5">
              <div className="flex gap-3">
                <div className="bg-[#00b6cc] px-2 rounded-sm py-0.5">---</div>
                <p>Serial No</p>
              </div>
              <div className="flex gap-3">
                <div className="bg-[#00b6cc] px-2 rounded-sm py-0.5 text-sm">
                  --- L
                </div>
                <p>Meter Reading</p>
              </div>
              <div className="flex gap-3">
                <div className="bg-[#00b6cc] px-2 rounded-sm py-0.5 text-sm">
                  Invalid date
                </div>
                <p>Last Updated</p>
              </div>
              <div className="flex gap-3">
                <div className="bg-[#00b6cc] px-2 rounded-sm py-0.5 text-sm">
                  Nov 24, 2025 10:20 AM
                </div>
                <p>Last Sync</p>
              </div>
            </div>
          </div>
        </div>

        {/* {monthly consumption} */}
        <div className="max-w-7xl mx-auto relative ">
          <div className=" border border-gray-200 rounded-md">
            <div className="flex justify-between border-b border-gray-200 py-7 px-5">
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
                          className="w-48 justify-between font-normal rounded-md border border-gray-300"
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
                            handleMonChange(m);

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
                  margin={{ top: 25, right: 25, left: 25, bottom: 30 }}
                >
                  <XAxis dataKey="start" stroke="#6b7280" />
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
                            x={x - 9}
                            y={y - 20}
                            width={20}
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
                            x={x - 15}
                            y={y - 20}
                            width={40}
                            height={20}
                            fill="orange"
                            rx={4}
                          />
                          <text
                            x={x + 5}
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
          <div className=" border border-gray-200 mt-5 pb-3 rounded-md  min-w-[800px]">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <p className="text-lg px-5 py-3 mt-4">Yearly Consumption</p>
            </div>
            <ChartContainer
              config={chartConfig}
              className="h-[400px] w-full min-w-[770px}"
            >
              <LineChart
                accessibilityLayer
                data={yearData}
                margin={{ top: 25, right: 25, left: 25, bottom: 30 }}
              >
                <XAxis dataKey="start" stroke="#6b7280" />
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
                    content={({ x, y, value }) => (
                      <g>
                        <rect
                          x={x - 15}
                          y={y - 20}
                          width={40}
                          height={20}
                          fill="orange"
                          rx={4}
                        />
                        <text
                          x={x + 5}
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

export default TenantHome;

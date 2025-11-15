"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
// import Chart from "react-apexcharts";
// import moment from "moment";
import { Bar, BarChart } from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip,
} from "@/components/ui/chart";

const tenantHome = () => {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [month, setMonth] = useState(null);
  const [year, setYear] = useState(null);
  // const currentDate = new Date();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tc/tenant/usageWithBillValue`,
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
        console.error(err.message);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tc/tenant/twoMonths?startDate=11/2025&endDate=02/2023`,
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
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `https://twfroute.perisync.work/api/v1/tc/tenant/twoYears`,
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
  }, []);

  // const chartData = [
  //   { month: "January", desktop: 186, mobile: 80 },
  //   { month: "February", desktop: 305, mobile: 200 },
  //   { month: "March", desktop: 237, mobile: 120 },
  //   { month: "April", desktop: 73, mobile: 190 },
  //   { month: "May", desktop: 209, mobile: 130 },
  //   { month: "June", desktop: 214, mobile: 140 },
  // ];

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

  const monthData =
    month?.events?.map((item) => ({
      start: item.start,
      end: item.end,
      value: Number(item.title),
    })) || [];

  const yearData = React.useMemo(() => {
    if (!year || !year.events) {
      return [];
    }

    const curr = year.events.CurrentYear || [];
    const prev = year.events.PreviousYear || [];

    const maxLength = Math.max(curr.length, prev.length);
    const list = [];

    for (let i = 0; i < maxLength; i++) {
      const currItem = curr[i];
      const prevItem = prev[i];

      const month =
        (currItem && currItem.start ? currItem.start.slice(5, 7) : null) ||
        (prevItem && prevItem.start ? prevItem.start.slice(5, 7) : null) ||
        String(i + 1);

      list.push({
        month: month,
        current: currItem ? Number(currItem.title) : 0,
        previous: prevItem ? Number(prevItem.title) : 0,
      });
    }

    return list;
  }, [year]);

  const currentYear = year?.events?.CurrentYear?.map((item, i) => ({}));
  const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ];

  return (
    <div className="w-full  mx-auto">
      {/* {Header} */}

      {/* {Body} */}
      <div className="w-full">
        <div className=" py-5 gap-5 lg:flex justify-between ">
          {/* {left} */}
          <div className="text-center flex justify-around w-full lg:w-4/5 py-5 border rounded-md border-gray-200">
            <div>
              <h2 className="text-gray-500">Consumption Comparison</h2>
              <div className="flex mt-5  justify-between gap-8">
                <div>
                  <p className="text-gray-600">Current Month</p>
                  <p className="text-lg">
                    {data?.currentBillValue?.billValue} L
                  </p>
                </div>
                <div className="border-r border-gray-300"></div>
                <div>
                  <p className="text-gray-600">Previous Month</p>
                  <p className="text-lg">
                    {data?.previousMonthBillValue?.billValue} L
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-gray-200"></div>
            <div className="text-center w-1/5 mt-7">
              <p>{data?.todayAvg === null ? "0" : data?.totalAvg} L</p>
              <p>Daily Average</p>
            </div>
          </div>
          {/* <div className="border border-gray-200"></div> */}

          {/* {right} */}
          <div className="w-full text-white border mt-5 lg:mt-0 border-gray-200 bg-[#00cfe8] p-5 rounded-md">
            <p className="text-lg font-bold">
              Flat & Floor No: {data?.flatNo}-{data?.floorNo}
            </p>
            <p>Total of 0 meters has been installed in my property.</p>
            <div className="grid grid-cols-2 mt-5 gap-5">
              <p>Serial No</p>
              <p>Meter Reading</p>
              <p>Last Updated</p>
              <p>Last Sync</p>
            </div>
          </div>
        </div>

        <div>
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <p className="text-lg">Monthly Consumption</p>
            </div>

            <div className="w-full">
              <ChartContainer
                config={chartConfig}
                className="min-h-[200px] w-full"
              >
                <BarChart accessibilityLayer data={monthData}>
                  <Bar dataKey="value" fill="var(--color-desktop)" radius={4} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
            </div>
          </div>
        </div>

        <div>
          <div className="p-4 border border-gray-200 mt-5 rounded-md">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <p className="text-lg">Monthly Consumption</p>
            </div>

            <div className="w-full">
              {/* <ChartContainer
                config={chartConfig}
                className="min-h-[200px] w-full"
              >
                <BarChart data={yearData}>
                  <Bar
                    dataKey="current"
                    fill="var(--color-desktop)"
                    radius={4}
                  />
                  <Bar
                    dataKey="previous"
                    fill="var(--color-mobile)"
                    radius={4}
                  />

                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer> */}

              <ChartContainer
                config={chartConfig}
                className="min-h-[200px] w-full"
              >
                <BarChart accessibilityLayer data={chartData}>
                  <Bar
                    dataKey="desktop"
                    fill="var(--color-desktop)"
                    radius={4}
                  />
                  <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
                </BarChart>
              </ChartContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default tenantHome;

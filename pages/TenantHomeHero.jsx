"use client";
import React from "react";
import { Icon } from "@iconify/react";

const TenantHomeHero = ({ data }) => {
  return (
    <div className="py-5 gap-5 lg:flex max-w-7xl mx-auto justify-between">
      {/* {left} */}
      <div className="text-center md:flex justify-around w-full lg:w-4/5 py-5 border rounded-md border-gray-200 dark:border-gray-700">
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

            <div className="border-r ml-1 dark:border-gray-700 border-gray-300"></div>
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
          <div className="w-full bg-red-500 h-2.5 mt-3 dark:border-gray-700 rounded-full border-gray-300"></div>
        </div>
        <div className="border dark:border-gray-700 border-gray-100 hidden md:block"></div>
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
      <div className="lg:w-[85%] w-full dark:border-gray-700 text-white border mt-5 pb-6 lg:pb-0 lg:mt-0 border-gray-200 bg-[#00cfe8] lg:p-5 p-3 rounded-md">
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
  );
};

export default TenantHomeHero;

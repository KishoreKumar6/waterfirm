"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

function Tabs({ className, ...props }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px] dark:bg-[#1f1d36]",
        className
      )}
      {...props}
    />
  );
}

// function TabsTrigger({ className, ...props }) {
//   return (
//     <TabsPrimitive.Trigger
//       data-slot="tabs-trigger"
//       className={cn(
//         "data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-500 dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 text-gray-500 border border-transparent  text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50  [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
//         className
//       )}
//       {...props}
//     />
//   );
// }

function TabsTrigger({ variant = "default", className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        // base styles
        "inline-flex items-center justify-center gap-1.5 h-10 text-sm font-medium whitespace-nowrap transition-[color,box-shadow]  border-transparent text-gray-500 dark:text-muted-foreground focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ",

        // active state styles
        " dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground dark:data-[state=active]:border-input",

        // focus styles
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring",

        // variants
        variant === "profilePage" &&
          "px-6 text-lg dark:bg-[#1f1d36] data-[state=active]:text-white data-[state=active]:bg-cyan-400 dark:data-[state=active]:bg-cyan-400",
        variant === "securityPage" &&
          "px-10 text-lg dark:bg-[#1f1d36] data-[state=active]:text-white data-[state=active]:bg-cyan-400 dark:data-[state=active]:bg-cyan-400",
        variant === "default" &&
          "data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-500 data-[state=active]:border-cyan-200 dark:bg-[#1f1d36] dark:data-[state=active]:text-cyan-400 dark:data-[state=active]:bg-[#1a3952]",

        className
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };

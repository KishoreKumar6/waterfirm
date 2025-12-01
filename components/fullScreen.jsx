"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";

export default function Fullscreen({ width = 28, fullscreenContainer }) {
  const [screen, setScreen] = useState(false);

  const handleFullScreen = () => {
    if (!fullscreenContainer) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
        setScreen(false);
      } else {
        document.documentElement.requestFullscreen();
        setScreen(true);
      }
    } else {
      const ele = document.getElementById(fullscreenContainer);
      if (document.fullscreenElement) {
        document.exitFullscreen();
        setScreen(false);
      } else {
        ele.requestFullscreen();
        setScreen(true);
      }
    }
  };

  return (
    <button
      onClick={handleFullScreen}
      className=" rounded cursor-pointer text-black ml-2"
    >
      {!screen ? (
        <div className="hover:bg-gray-100 hidden md:block dark:hover:bg-gray-800 rounded-full px-2 py-2">
          <div className="border-2 border-gray-500 dark:border-gray-400 rounded-sm px-0.5">
            <Icon
              icon="tdesign:fullscreen"
              width="18"
              height="20"
              className="text-gray-700 dark:text-gray-300"
            />
          </div>
        </div>
      ) : (
        <div className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full px-2 py-2">
          <Icon
            icon="mdi:fullscreen-exit"
            width="20"
            className=" text-gray-700 dark:text-gray-300"
          />
        </div>
      )}
    </button>
  );
}

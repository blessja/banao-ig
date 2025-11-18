"use client";

import { IconProps } from "@/svg";
import { FC, useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

interface DeviceOptionsDropdownProps {
  Icon: FC<IconProps>;
  text: string;
  onChange: (arg: MediaDeviceInfo) => void;
  arr: MediaDeviceInfo[];
  selectedDeviceId: ConstrainDOMString | null;
}

const DeviceOptionsDropdown: FC<DeviceOptionsDropdownProps> = ({
  Icon,
  text,
  onChange,
  arr,
  selectedDeviceId,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen((prev) => !prev);
  useEffect(() => {
    const outsideClickHandler = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", outsideClickHandler);
    return () => {
      window.removeEventListener("mousedown", outsideClickHandler);
    };
  }, []);

  const selectOption = (obj: MediaDeviceInfo) => {
    onChange(obj);
    const timeOut = setTimeout(() => {
      setOpen(false);
    }, 50);
    return () => {
      clearTimeout(timeOut);
    };
  };
  return (
    <div
      onClick={toggleOpen}
      ref={wrapperRef}
      className="w-[10.5rem] h-9 px-3 py-2 rounded-3xl border border-[#999999] justify-between items-center inline-flex relative cursor-pointer z-[1]"
    >
      <div className="justify-start items-center gap-1 flex">
        <div className="w-4 h-4 relative">
          <Icon className="w-4 h-4 text-[#999999]" />
        </div>
        <div className="w-24 text-zinc-500 text-sm font-normal font-inter leading-tight text-ellipsis line-clamp-1">
          {text}
        </div>
      </div>
      <div className="w-4 h-4 relative">
        <ChevronDownIcon
          className={cn(
            "text-[#737780] transition-all duration-300 cursor-pointer",
            open ? "rotate-180" : "rotate-0"
          )}
        />
      </div>
      <div
        className={cn(
          "absolute bottom-[100%] left-0 transition-all duration-200 flex-col border border-zinc-100 rounded bg-white py-2",
          open ? "flex" : "hidden"
        )}
      >
        {arr.map((obj, i) => (
          <div
            key={i}
            onClick={() => selectOption(obj)}
            className={cn(
              "brder-b border-zinc-200 px-3 py-2 min-w-80 text-sm cursor-pointer pl-8 hover:bg-zinc-300 relative",
              selectedDeviceId === obj.deviceId
                ? "text-blue-500 hover:text-blue-400"
                : "text-zinc-700 hover:text-zinc-800"
            )}
          >
            {selectedDeviceId === obj.deviceId && (
              <div className="absolute top-0 bottom-0 left-2 w-4 flex justify-center items-center">
                <CheckIcon className="size-4" />
              </div>
            )}
            <p className={"text-ellipsis line-clamp-1"}>{obj.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeviceOptionsDropdown;

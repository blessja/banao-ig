"use client";

import { FC, MouseEventHandler, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { UserCircleIcon } from "@heroicons/react/24/solid";
import { UserIcon } from "@heroicons/react/24/solid";
import { cn } from "@/utils/cn";
import { detail, signout } from "@/services/authentication";
import { useRouter } from "next/navigation";
import { useToast } from "../ui/use-toast";

interface ProfileDropdownProps {}

const ProfileDropdown: FC<ProfileDropdownProps> = ({}) => {
  const [username, setUsername] = useState<string>("");
  const router = useRouter();
  const [show, setShow] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const toggleShow = () => {
    setShow((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShow(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const options: { name: string; onClick: MouseEventHandler }[] = [
    // {
    //   name: "Edit profile",

    //   onClick: (e) => {
    //     e.stopPropagation();
    //     setShow(false);
    //     toast({
    //       variant: "destructive",
    //       description: "This page is under development",
    //     });

    //   },
    // },
    {
      name: "Workplace preferences",

      onClick: (e) => {
        e.stopPropagation();
        setShow(false);
        router.push("/dashboard/workspacepreferences");
      },
    },
    {
      name: "Manage Plan",

      onClick: (e) => {
        e.stopPropagation();
        setShow(false);
        router.push("/dashboard/workspacepreferences#billing");
      },
    },
    {
      name: "Book a Demo",

      onClick: (e) => {
        e.stopPropagation();
        setShow(false);
        window.open(
          "https://meetings.hubspot.com/hello-interviewgodai",
          "_blank"
        );
      },
    },
    {
      name: "Help and Support",

      onClick: (e) => {
        e.stopPropagation();
        setShow(false);
        router.push("/help");
      },
    },
    {
      name: "Sign out",
      onClick: () => {
        signout();
        router.push("/login");
      },
    },
  ];
  const fetchUsername = async () => {
    try {
      const data = await detail();
      setUsername(data?.workspace_detail?.workspace_name || "");
    } catch (error) {
      console.error("Error fetching username:", error);
    }
  };

  useEffect(() => {
    fetchUsername();
  }, []);
  return (
    <div
      className="w-fit h-8 justify-start items-center gap-0.5 inline-flex relative cursor-pointer"
      onClick={toggleShow}
      ref={dropdownRef}
    >
      <div>
        {" "}
        <UserCircleIcon className="size-9 fill-gray-200" />
      </div>
      <button
        className={cn(
          "transition-all duration-200",
          show ? "rotate-180" : "rotate-0"
        )}
      >
        <ChevronDownIcon className={"size-4 text-gray-300"} />
      </button>
      <div
        className={cn(
          "transition-all duration-200 flex flex-col gap-0 rounded-lg bg-white border-gray-200 border py-0.5 absolute",
          show
            ? "top-[calc(100%+0.25rem)] right-1 z-50"
            : "opacity-0 top-[calc(100%-0.5rem)] -right-1 select-none pointer-events-none"
        )}
      >
        <div
          className="w-fit min-w-44 px-2 py-2 justify-start items-center gap-2 inline-flex"
          onClick={(e) => {
            e.stopPropagation();
            setShow(false);
            router.push("/dashboard/workspacepreferences");
          }}
        >
          <UserIcon className="size-7 fill-white bg-gray-200 rounded-md px-[0.15rem] py-[0.15rem]" />
          <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
            <span className="font-semibold"> {username || "Loading..."} </span>
          </p>
        </div>
        <hr className="border-t border-gray-200 my-1 mx-2" />
        {/* Options */}
        {options.map((obj, i) => (
          <div key={i}>
            <button
              //key={i}
              onClick={obj.onClick}
              className="w-fit min-w-44 px-2 py-1.5 justify-start items-center gap-2 inline-flex hover:bg-slate-600/5"
            >
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                {obj.name}
              </p>
            </button>
            {i === 1 && <hr className="border-t border-gray-200 my-1 mx-2" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileDropdown;

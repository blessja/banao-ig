"use client";
import { Separator } from "@/components/ui/separator";
import React, { useState } from "react";
import { cheatingDetection } from "../../../../../../../../constants";
import Image from "next/image";
import { log } from "console";

interface Tab3Props {
  data: any;
  images: { status: string; url: string }[];
}

const Tab3: React.FC<Tab3Props> = ({ data, images }) => {
  const [viewMore, setViewMore] = useState(false);

  const displayedData = viewMore ? images : images?.slice(0, 5);
  console.log("cheating data", data);

  const handleToggleView = () => {
    setViewMore(!viewMore);
  };

  return (
    <div>
      <div className="mb-16">
        {/* Tab proctoring */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>Tab proctoring</p>
              <p className="text-xs text-gray-500">
                Tracking of whether the candidate moved out of the tab during the
                test.
              </p>
            </div>
            <p
              className={`${data?.TAB_PROCTORING
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.TAB_PROCTORING ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
        {/*no face detection*/}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>No face Detection</p>
              <p className="text-xs text-gray-500">
                This will show if the user was absent during any part of the interview.
              </p>
            </div>
            <p
              className={`${data?.NO_FACE
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.NO_FACE ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
        {/* Multiple people detection */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>Multiple people detection</p>
              <p className="text-xs text-gray-500">
                Tracking of whether there is multiple people present during the
                test in the frame.
              </p>
            </div>
            <p
              className={`${data?.MULTIPLE_FACES
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.MULTIPLE_FACES ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
        {/* Multiple people detection */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>Multiple monitor detection</p>
              <p className="text-xs text-gray-500">
                Tracking of whether there is multiple monitor/screens present during the
                test in the frame.
              </p>
            </div>
            <p
              className={`${data?.MULTIPLE_MONITORS
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.MULTIPLE_MONITORS ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
        {/* Al plagiarism detection */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>Al plagiarism detection</p>
              <p className="text-xs text-gray-500">
                This will detect whether a candidate has received help from an
                outside source. This feature uses artificial intelligence.
              </p>
            </div>
            <p
              className={`${data?.AI_PLAGIARISM
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.AI_PLAGIARISM ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
        {/* Copy / Paste tracking */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>Copy / Paste tracking</p>
              <p className="text-xs text-gray-500">
                Tracking of whether the candidate has pasted something in the
                test.
              </p>
            </div>
            <p
              className={`${data?.COPY_PASTE
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.COPY_PASTE ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
          {/* Exit fullscreen */}
         <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 gap-2">
            <div>
              <p>Exit fullscreen</p>
              <p className="text-xs text-gray-500">
                Tracking of whether the candidate has exited fullscreen mode during the
                test.
              </p>
            </div>
            <p
              className={`${data?.EXIT_FULLSCREEN
                ? "bg-red-700/20 text-red-700"
                : "bg-gray-700/20 text-gray-700"
                } p-1 px-4 w-auto text-base rounded-3xl`}
            >
              {data?.EXIT_FULLSCREEN ? "Detected" : "Not Detected"}
            </p>
          </div>
          <Separator />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
        <p className="font-bold">Photos taken during the assessment:</p>
        {images && images.length <= 5 ? (
          ""
        ) : (
          <p
            className="text-blue-500 underline underline-offset-2 cursor-pointer"
            onClick={handleToggleView}
          >
            {viewMore ? "View Less" : "View More"}
          </p>
        )}
      </div>

      <div className="flex my-4 items-center gap-4 w-full flex-wrap">
        {displayedData?.map((item, index) => (
          <div className="h-40 w-40" key={index}>
            <img
              className={`object-cover h-full border ${item.status === "error" ? "border-red-700/20 border-8" : ""
                } rounded-md`}
              src={item?.url}
              alt="img"
              width={400}
              height={100}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tab3;

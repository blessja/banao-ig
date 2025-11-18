"use client";
import React, { useState, useEffect } from "react";
import axios from "axios"; // Ensure axios is imported
import { get_image } from "@/services/assessment";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";

interface ImageQnaProps {
  onResponseChange: (response: boolean[], indexVal: string) => void;
  data: any;
  indexVal: string;
  length: { lengthQuestion: number; index: number };
}

const Page: React.FC<ImageQnaProps> = ({
  onResponseChange,
  data,
  indexVal,
  length,
}) => {
  const [checkedStates, setCheckedStates] = useState([
    false,
    false,
    false,
    false,
  ]);
  const [visibleStates, setVisibleStates] = useState([
    false,
    false,
    false,
    false,
  ]);
  const [responses, setResponses] = useState<number>(-1);
  const [QueimageUrls, setQueImageUrls] = useState<string[]>([]);
  const [OptimageUrls, setOptImageUrls] = useState<string[]>([]);

  const handleTabResponseChange = (response: number) => {
    setResponses(response);
  };

  const { options, question } = data;
  console.warn("dataa", data);
  const parsedOptions = JSON.parse(options);
  const parsedQuestion = JSON.parse(question);

  const handleImageClick = (index: number) => {
    if (data.type === "Multiple Correct") {
      // Allow multiple selections
      const newCheckedStates = checkedStates.map((state, i) =>
        i === index ? !state : state
      );
      const newVisibleStates = checkedStates[index]
        ? visibleStates.map((state, i) => false)
        : visibleStates.map((state, i) => (i === index ? true : state));
      setCheckedStates(newCheckedStates);
      setVisibleStates(newVisibleStates);
    } else {
      // Single selection mode
      const newCheckedStates = checkedStates.map((state, i) =>
        i === index ? !state : false
      );
      const newVisibleStates = checkedStates[index]
        ? visibleStates.map((state, i) => false)
        : visibleStates.map((state, i) => (i === index ? true : false));
      setCheckedStates(newCheckedStates);
      setVisibleStates(newVisibleStates);
    }
    handleTabResponseChange(index);
  };

  useEffect(() => {
    setCheckedStates([false, false, false, false]);
    setVisibleStates([false, false, false, false]);
  }, [indexVal]);

  useEffect(() => {
    const fetchQueImageUrls = async () => {
      const urls = await Promise.all(
        parsedQuestion.map(async (item: any) => {
          if (item.type === "image") {
            try {
              const response = await get_image({
                key: item.value,
              });
              console.warn("response", response);
              return response.url;
            } catch (error) {
              console.error("Error fetching image URL:", error);
              return "";
            }
          }
          return "";
        })
      );
      setQueImageUrls(urls);
    };

    const fetchOptImageUrls = async () => {
      const urls = await Promise.all(
        parsedOptions.map(async (item: any) => {
          if (item.type === "image") {
            try {
              const response = await get_image({
                key: item.value,
              });
              console.warn("response", response);
              return response.url;
            } catch (error) {
              console.error("Error fetching image URL:", error);
              return "";
            }
          }
          return "";
        })
      );
      setOptImageUrls(urls);
    };
    fetchOptImageUrls();
    fetchQueImageUrls();
  }, [indexVal]);

  useEffect(() => {
    onResponseChange(checkedStates, indexVal);
  }, [checkedStates]);

  return (
    <div className="bg-neutral-50 fixed inset-0 top-5 flex justify-start items-start">
      <div className="w-1/2 h-[90vh] mt-16 overflow-auto bg-white border border-gray-200 flex flex-col justify-center items-end 2xl:pl-[calc(50vw-36rem)] pt-8">
        <div className="w-[31rem] h-[37.5rem] flex-col justify-start items-start gap-12 inline-flex">
          <div className="h-48 flex-col justify-start items-start gap-4 flex">
            <p className="text-blue-600 text-sm font-bold font-inter items-start pt-16 ps-5">
              Question {`${length.index}/${length.lengthQuestion}`}
            </p>
            <div className="ps-5">
              {parsedQuestion.map((item: any, i: number) => (
                <div key={i}>
                  {item.type === "text" && (
                    <p className="text-slate-800 text-[1.5rem] font-normal font-inter">
                      {item.value}
                    </p>
                  )}
                  {item.type === "image" && QueimageUrls[i] && (
                    <div className="box-border h-96 w-[28rem] p-4 ms-5 bg-neutral-50 min-h-96 max-h-96 rounded-2xl">
                      <img
                        src={QueimageUrls[i]}
                        alt={`Image for question ${length.index}`}
                        className="h-full w-full"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="h-[90vh] mt-16 overflow-auto flex flex-col pt-8 justify-start pl-32 pr-32 bg-white w-full">
        <div className="pt-10">
          <p className="pt-16 items-start text-gray-500">Select Multiple</p>
          <div
            className={
              parsedOptions.some((option: any) => option.type === "image" || option.type.endsWith("code"))
                ? "grid grid-cols-2 gap-4" // Only apply two columns if any options are of type image
                : "flex flex-col"
            }
          >
          {parsedOptions.map((option: any, index: number) =>
            option.type === "image" ? (
              <div key={index} className="grid">
                <div
                  className={`relative block min-h-64 bg-neutral-50 rounded-md mt-6 overflow-hidden hover:bg-[#E8F0FE] ${
                    checkedStates[index]
                      ? "border-blue-500 bg-blue-50 border-[0.25rem]"
                      : ""
                  }`}
                  onClick={() => handleImageClick(index)}
                >
                 
                  <div className="p-4">
                    {option.type === "text" && <div>{option.value}</div>}
                    {option.type === "image" && OptimageUrls[index] && (
                      <img
                        src={OptimageUrls[index]}
                        alt={`Option image ${index + 1}`}
                        className="h-[40vh] w-[40vh] object-cover grid grid-cols-2"
                      />
                    )}
                  </div>
                  <input
                    className={`absolute top-4 right-4 z-10 -ms-[1rem] me-[6px] mt-[0.15rem] pt-[0.10rem] ps-[0.15rem] h-[1.25rem] w-[1.25rem] appearance-none rounded-full border-[0.125rem] border-solid border-blue-500 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-checkbox before:shadow-transparent before:content-[''] checked:border-blue-500 checked:bg-blue-500 checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ms-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-white checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-black/60 focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-black/60 focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-checkbox checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ms-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-white checked:focus:after:bg-transparent rtl:float-right dark:border-neutral-400 dark:checked:border-primary dark:checked:bg-blue-500 ${
                      visibleStates[index] ? "" : "hidden"
                    }`}
                    type="checkbox"
                    id={`checkbox-${index}`}
                    checked={checkedStates[index]}
                    onChange={() => handleImageClick(index)}
                    aria-label={`Select option ${index + 1}`}
                  />
                  <div
                    className={`absolute inset-0 bg-blue-500 opacity-20 ${
                      checkedStates[index] ? "block" : "hidden"
                    }`}
                  ></div>
                </div>
              </div>
            ) : option.type === "text" ? (
              <div
                key={index}
                className={`block min-h-[1.5rem] p-[1.5rem] border cursor-pointer rounded-md mt-6 mr-6 pt-3 pb-3 ${
                  checkedStates[index] ? "bg-blue-500" : "hover:bg-[#E8F0FE]"
                }`}
                onClick={() => handleImageClick(index)}
              >
                <input
                  className="relative float-left -ms-[1rem] me-[6px] mt-[0.15rem] pt-[0.10rem] ps-[0.15rem] h-[1.25rem] w-[1.25rem] appearance-none rounded-full border-[0.125rem] border-solid border-secondary-500 outline-none bg-white checked:border-blue-500 checked:bg-white checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ms-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-blue-500 checked:after:bg-transparent checked:after:content-[''] hover:bg-white"
                  type="checkbox"
                  id={`checkbox-${index}`}
                  checked={checkedStates[index]}
                  onChange={() => handleImageClick(index)}
                  onClick={(e) => e.stopPropagation()} // Prevents triggering the parent div's onClick
                />
                <label
                  className={`inline-block ps-[0.15rem] hover:cursor-pointer ${
                    checkedStates[index] ? "text-white" : "text-gray-500"
                  }`}
              //    htmlFor={`checkbox-${index}`}
                  onClick={() => handleImageClick(index)}
                >
                  {option.value}
                </label>
              </div>
            ) : (
              <div
                key={index}
                className={`box-border relative block h-[30vh] hover:bg-[#E8F0FE] overflow-auto mostly-customized-scrollbar bg-[#F5F2F0] rounded-md mt-6 mr-6  ${
                  checkedStates[index]
                    ? "border-blue-500 bg-blue-50 border-[0.25rem]"
                    : ""
                }`}
                onClick={() => handleImageClick(index)}
              >
                <input
                  className={`absolute top-4 right-4 z-10 -ms-[1rem] me-[6px] mt-[0.15rem] pt-[0.10rem] ps-[0.15rem] h-[1.25rem] w-[1.25rem] appearance-none rounded-full border-[0.125rem] border-solid border-blue-500 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-checkbox before:shadow-transparent before:content-[''] checked:border-blue-500 checked:bg-blue-500 checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ms-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-white checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-black/60 focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-black/60 focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-checkbox checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ms-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-solid checked:focus:after:border-white checked:focus:after:bg-transparent rtl:float-right dark:border-neutral-400 dark:checked:border-primary dark:checked:bg-blue-500 ${
                    visibleStates[index] ? "" : "hidden"
                  }`}
                  type="checkbox"
                  id={`checkbox-${index}`}
                  checked={checkedStates[index]}
                  onChange={() => handleImageClick(index)}
                />
                <div
                  className={`absolute inset-0 bg-blue-500 opacity-20 ${
                    checkedStates[index] ? "block" : "hidden"
                  }`}
                ></div>
                 <div className="scroll-m-9 hover:bg-[#E8F0FE]">
                {option.type === "python code" && (
                 
                  <SyntaxHighlighter language="python">
                    {atob(option.value)}
                  </SyntaxHighlighter>
                  
                )}
                 
                {option.type === "javascript code" && (
                  <SyntaxHighlighter language="javascript">
                    {atob(option.value)}
                  </SyntaxHighlighter>
                )}
                {option.type === "c++ code" && (
                  <SyntaxHighlighter language="c">
                    {atob(option.value)}
                  </SyntaxHighlighter>
                )}
                {option.type === "java code" && (
                  <SyntaxHighlighter language="java">
                    {atob(option.value)}
                  </SyntaxHighlighter>
                )}
               </div>
              </div>
            )
          )}
          </div>
        </div>
      </div>
      <style jsx>{`
         /* width */
  .mostly-customized-scrollbar::-webkit-scrollbar {
  width: 5px;
  height: 5px;
  background-color: #fff; /* or add it to the track */
}
.mostly-customized-scrollbar::-webkit-scrollbar:horizontal{
height:2.5px;
}
/* Add a thumb */
.mostly-customized-scrollbar::-webkit-scrollbar-thumb {
  background:#aaa ;
  border-radius:10px;
}
      `}</style>
    </div>
    
  );
};

export default Page;




import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";

interface Props {
  data: any;
}
const Tab3: React.FC<Props> = ({ data }) => {
  console.warn("coding details", data);
  return (
    <div>
      {data &&
        data.length &&
        data.map((item: any, index: any) => {
          return (
            <div key={index} className="my-4">
              <div className=" flex items-center gap-2">
                <p className="font-bold">{index + 1}.</p>
                <p className=" font-bold">
                  {item?.question?.question?.question?.[0]?.value}
                </p>
              </div>
              <div className="flex">
                {item?.status == "fail" || item?.status == "skip" ? (
                  <div className="w-[0.3%] bg-[#D11B1B]"></div>
                ) : (
                  <div className="w-[0.3%] bg-[#00B879]"></div>
                )}
                <div className="w-[92%] text-gray-500">
                  <SyntaxHighlighter language="c">
                    {atob(item?.source_code)}
                  </SyntaxHighlighter>
                </div>
                {item?.status == "fail" ? (
                  <div className="w-[7%] bg-[#F0F0F0]">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#d11b1b] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight ">
                        Fail
                      </div>
                    </div>
                  </div>
                ) : item?.status == "skip" ? (
                  <div className="w-[7%] bg-[#F0F0F0]">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#d11b1b] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight">
                        skipped
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-[7%] bg-[#F0F0F0]">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#00b879] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight">
                        Pass
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Tab3;

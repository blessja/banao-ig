import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";

interface Props {
  data: any;
}
const Tab4: React.FC<Props> = ({ data }) => {
  console.warn("coding details", data);
 return (
    <div>
      {data &&
        data.length &&
        data.map((item : any, index : any) => {
          return (
            <div key={index} className="my-4">
              <div className="flex items-start gap-2">
                <p className="font-bold">{index + 1}.</p>
                <p className="font-bold break-words">
                  {item?.question?.question?.question?.[0]?.value}
                </p>
              </div>
              <div className="flex flex-col md:flex-row">
                {item?.status == "fail" || item?.status == "skip" ? (
                  <div className="w-full md:w-[0.3%] h-1 md:h-auto bg-[#D11B1B]"></div>
                ) : (
                  <div className="w-full md:w-[0.3%] h-1 md:h-auto bg-[#00B879]"></div>
                )}
                <div className="w-full md:w-[92%] text-gray-500">
                  <SyntaxHighlighter language="c">
                    {atob(item?.source_code)}
                  </SyntaxHighlighter>
                </div>
                {item?.status == "fail" ? (
                  <div className="w-full md:w-[7%] bg-[#F0F0F0] flex justify-center md:justify-start items-start p-2">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#d11b1b] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight ">
                        Fail
                      </div>
                    </div>
                  </div>
                ) : item?.status == "skip" ? (
                  <div className="w-full md:w-[7%] bg-[#F0F0F0] flex justify-center md:justify-start items-start p-2">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#d11b1b] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight ">
                        Skipped
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full md:w-[7%] bg-[#F0F0F0] flex justify-center md:justify-start items-start p-2">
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

export default Tab4;

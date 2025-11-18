import {
  faBlackboard,
  faCheckCircle,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";
import {IconProp} from "@fortawesome/fontawesome-svg-core"

interface Props {
  data: any;
}
const Tab4: React.FC<Props> = ({ data }) => {
  // console.warn("coding details", data);

const getQuestionValue = (q: string | { type: string; value: string }[]): string =>
  ((typeof q === 'string' ? JSON.parse(q) : q)[0]?.value) ?? '';
  return (
    <div>
      {data &&
        data.length &&
        data.map((item: any, index: any) => {
          // console.log( "item",item);
          return (
            <div key={index} className="my-4">
              <div className=" flex items-center gap-2">
                <p className="font-bold">{index + 1}. {getQuestionValue(item.question)}</p>
                <p className=" font-bold">{item?.question?.[0]?.value}</p>
                {item.marks === 0 ? (
                  <div className="ml-auto w-[7%]">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#d11b1b] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight ">
                        Fail
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-[7%] ml-auto">
                    <div className="w-14 h-[21px] px-3.5 pt-px bg-[#00b879] rounded-[10px] border justify-center items-center inline-flex">
                      <div className="text-white text-xs font-medium font-['Inter'] leading-tight">
                        Pass
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className=" ml-4 flex">
                <div className="w-[92%] text-gray-500">
                  {item?.options?.map((option: any, optionIndex: any) => (
                    <p
                      className={`flex items-center ${
                        option?.status?.split(" ")[0] === "incorrect"
                          ? "ml-1"
                          : ""
                      }`}
                      key={optionIndex}
                    >
                      <span className="font-bold">
                        {option?.status?.split(" ")[0] === "correct" ? (
                          <FontAwesomeIcon
                            icon={faCheckCircle as IconProp}
                            className="mr-2 text-[#00b879]"
                          />
                        ) : (
                          <div className="mr-4 w-2 h-2 rounded-full bg-black"></div>
                        )}
                      </span>
                      {option?.data?.value}
                      {(option?.status === "incorrect and selected" ||
                        option?.status === "correct and selected") && (
                        <span className="text-black">&nbsp; (Selected)</span>
                      )}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Tab4;

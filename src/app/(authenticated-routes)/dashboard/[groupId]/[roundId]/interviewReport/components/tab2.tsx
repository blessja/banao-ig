import React from "react";

interface Props {
  data: {
    question: string;
    answer: string;
  }[];
}
const Tab2: React.FC<Props> = ({ data }) => {
return (
    <div>
      {data &&
        data.length &&
        data.map((item, index) => {
          return (
            <div key={index} className="my-4">
              <div className="flex items-start gap-2">
                <p className="font-bold">{index + 1}.</p>
                <p className="font-bold">{item?.question}</p>
              </div>
              <p className="text-gray-500 break-words">{item?.answer}</p>
            </div>
          );
        })}
    </div>
  );
};

export default Tab2;

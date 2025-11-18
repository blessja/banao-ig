import React, { useState, useEffect } from "react";

interface ImageQuestionProps {
  onResponseChange: (response: boolean[], indexVal: string) => void;
  data: any;
  indexVal: string;
  length: { lengthQuestion: number; index: number };
}

type Checkbox = {
  value: string;
  label: string;
};

const ImageQuestion: React.FC<ImageQuestionProps> = ({
  onResponseChange,
  data,
  indexVal,
  length,
}) => {
  const { options, question } = data;
  const [questionimg, setQuestionImg] = useState();

  const parsedOptions = JSON.parse(options);
  const parsedQuestion = JSON.parse(question);

  const checkboxes: Checkbox[] = parsedOptions.map(
    (option: any, index: number) => ({
      value: index.toString(),
      label: option.value,
    })
  );
  console.warn("imageQuestion");
  const [checkedStates, setCheckedStates] = useState<boolean[]>(
    new Array(checkboxes.length).fill(false)
  );

  useEffect(() => {
    setCheckedStates(new Array(checkboxes.length).fill(false));
  }, [indexVal]);

  const handleCheckboxChange = (index: number) => {
    const newCheckedStates = checkedStates.map((state, i) =>
      i === index ? !state : state
    );
    setCheckedStates(newCheckedStates);
  };

  useEffect(() => {
    console.log("ytt");

    if (question[1]) {
      setQuestionImg(question[1].value);
    }
  }, []);
  useEffect(() => {
    onResponseChange(checkedStates, indexVal);
  }, [checkedStates]);

  return (
    <>
      <div className="bg-neutral-50 fixed inset-0 flex justify-start items-start">
        <div className="w-[36rem] h-full bg-white border border-gray-200 flex flex-col justify-center items-end 2xl:pl-[calc(50vw-36rem)] pt-8">
          <div className="w-[31rem] h-[37.5rem] flex-col justify-start items-start gap-12 inline-flex">
            <div className="h-48 flex-col justify-start items-start gap-4 flex">
              <p className="text-blue-600 text-sm font-bold font-inter items-start pt-16 ps-5">
                Question {`${length.index + 1}/${length.lengthQuestion}`}
              </p>
              <p className="text-slate-800 text-[1.5rem] font-normal font-inter ps-5">
                {parsedQuestion[0].value}
              </p>
              <div className="box-border h-96 w-[28rem] p-4 ms-5 bg-neutral-50 min-h-96 max-h-96 rounded-2xl">
                <img src={questionimg} alt="IMG" className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="h-full flex flex-col pt-8 justify-start pl-18 bg-white w-full">
          <div className="pt-16">
            <p className="pt-16 items-start text-gray-500">Select Multiple</p>
            {checkboxes.map(({ value, label }, index) => (
              <div
                key={value}
                className={`block min-h-[1.5rem] p-[1.5rem] border rounded-md mt-6 mr-6 pt-3 pb-3 ${
                  checkedStates[index] ? "bg-blue-500" : ""
                }`}
              >
                <input
                  className="relative float-left -ms-[1rem] me-[6px] mt-[0.15rem] pt-[0.10rem] ps-[0.15rem] h-[1.25rem] w-[1.25rem] appearance-none rounded-full border-[0.125rem] border-solid border-secondary-500 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-checkbox before:shadow-transparent before:content-[''] checked:border-blue-500 checked:bg-white checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ms-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-blue-500 checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-black/60 focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-black/60 focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-checkbox checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ms-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-solid checked:focus:after:border-blue-500 checked:focus:after:bg-transparent rtl:float-right dark:border-neutral-400 dark:checked:border-primary dark:checked:bg-white"
                  type="checkbox"
                  id={`checkbox-${index}`}
                  checked={checkedStates[index]}
                  onChange={() => handleCheckboxChange(index)}
                />
                <label
                  className={`inline-block ps-[0.15rem] hover:cursor-pointer ${
                    checkedStates[index] ? "text-white" : "text-gray-500"
                  }`}
                  htmlFor={`checkbox-${index}`}
                >
                  {label}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ImageQuestion;

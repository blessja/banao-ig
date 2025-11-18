"use client";
import React, { useEffect, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

interface PageProps {
    onResponseChange: (response: number | null,indexVal:number) => void,
    data: any,indexVal:any,length:any,
}

const Page: React.FC<PageProps> = ({ onResponseChange,data,indexVal,length }) => {
    
    const [checkedStates, setCheckedStates] = useState([false, false,false, false]);
    const [visibleStates, setVisibleStates] = useState([false, false,false, false]);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    const handleOptionClick = (index: number) => {
        const newCheckedStates = checkedStates.map((state, i) => i === index ? !state : false);
        const newVisibleStates = checkedStates[index]
            ? visibleStates.map(() => false)
            : visibleStates.map((state, i) => i === index ? true : false);
        setCheckedStates(newCheckedStates);
        setVisibleStates(newVisibleStates);
        setSelectedOption(index);  // Set the selected option here
    };
   
    useEffect(() => {
        console.log(selectedOption);
        onResponseChange(selectedOption,indexVal);
    }, [selectedOption]);



    const codes = [
        `<configuration>
    ...
    <filesets>
        <fileset dir="/">
            <include name="**/*.*"/>
        </fileset>
    </filesets>
</configuration>`,
        `<configuration>
    ...
    <filesets>
        <fileset dir="/">
            <include name="**/*.*"/>
        </fileset>
    </filesets>
</configuration>`,
`<configuration>
    ...
    <filesets>
        <fileset dir="/">
            <include name="**/*.*"/>
        </fileset>
    </filesets>
</configuration>`,
        `<configuration>
    ...
    <filesets>
        <fileset dir="/">
            <include name="**/*.*"/>
        </fileset>
    </filesets>
</configuration>`,

    ];

    const questionCode = `<configuration>
    ...
    <filesets>
        <fileset dir="/">
            <include name="**/*.*"/>
        </fileset>
    </filesets>
</configuration>`;


    return (
        <>
        <div className="bg-neutral-50 fixed w-lvw  inset-0 flex justify-start items-start">
            <div className="w-1/2 h-full bg-white border border-gray-200 flex flex-col justify-center items-end 2xl:pl-[calc(50vw-36rem)] pt-8">
                <div className="w-[31rem] h-[37.5rem] flex-col justify-start items-start gap-12 inline-flex">
                    <div className="h-48 flex-col justify-start items-start gap-4 flex">
                        <p className="text-blue-600 text-sm font-bold font-inter items-start pt-16 ps-5">
                            Question {`${length.index}/${length.lengthQuestion}`}
                        </p>
                        <p className="text-slate-800 text-[1.5rem] font-normal font-inter ps-5">
                            Which code can fix this?
                        </p>
                        <div className='box-border h-96 w-[28rem] p-1 ms-5 bg-[#F5F2F0] rounded-2xl'>
                            <SyntaxHighlighter language="xml" lineProps={{style: {wordBreak: 'break-all', whiteSpace: 'pre-wrap'}}} wrapLines={true} >
                                {questionCode}
                            </SyntaxHighlighter>
                        </div>
                    </div>
                </div> 
            </div>
            <div className="overflow-y-scroll h-svh flex flex-col pt-8 justify-start pl-10 pr-10 bg-white w-full">
                <div className="pt-16">
                    <p className="pt-10 items-start text-gray-500">Select Any One</p>
                    <div>
                        {checkedStates.map((isChecked, index) => (
                            <div
                                key={index}
                                className={`box-border relative block min-h-64 bg-[#F5F2F0] rounded-md mt-6 mr-6 overflow-hidden ${
                                    isChecked ? 'border-blue-500 bg-blue-50 border-[0.25rem]' : ''
                                }`}
                                onClick={() => handleOptionClick(index)}
                            >
                                <input
                                    className={`absolute top-4 right-4 z-10 -ms-[1rem] me-[6px] mt-[0.15rem] pt-[0.10rem] ps-[0.15rem] h-[1.25rem] w-[1.25rem] appearance-none rounded-full border-[0.125rem] border-solid border-blue-500 outline-none before:pointer-events-none before:absolute before:h-[0.875rem] before:w-[0.875rem] before:scale-0 before:rounded-full before:bg-transparent before:opacity-0 before:shadow-checkbox before:shadow-transparent before:content-[''] checked:border-blue-500 checked:bg-blue-500 checked:before:opacity-[0.16] checked:after:absolute checked:after:-mt-px checked:after:ms-[0.25rem] checked:after:block checked:after:h-[0.8125rem] checked:after:w-[0.375rem] checked:after:rotate-45 checked:after:border-[0.125rem] checked:after:border-l-0 checked:after:border-t-0 checked:after:border-solid checked:after:border-white checked:after:bg-transparent checked:after:content-[''] hover:cursor-pointer hover:before:opacity-[0.04] hover:before:shadow-black/60 focus:shadow-none focus:transition-[border-color_0.2s] focus:before:scale-100 focus:before:opacity-[0.12] focus:before:shadow-black/60 focus:before:transition-[box-shadow_0.2s,transform_0.2s] focus:after:absolute focus:after:z-[1] focus:after:block focus:after:h-[0.875rem] focus:after:w-[0.875rem] focus:after:rounded-[0.125rem] focus:after:content-[''] checked:focus:before:scale-100 checked:focus:before:shadow-checkbox checked:focus:before:transition-[box-shadow_0.2s,transform_0.2s] checked:focus:after:-mt-px checked:focus:after:ms-[0.25rem] checked:focus:after:h-[0.8125rem] checked:focus:after:w-[0.375rem] checked:focus:after:rotate-45 checked:focus:after:rounded-none checked:focus:after:border-[0.125rem] checked:focus:after:border-l-0 checked:focus:after:border-t-0 checked:focus:after:border-solid checked:focus:after:border-white checked:focus:after:bg-transparent rtl:float-right dark:border-neutral-400 dark:checked:border-primary dark:checked:bg-blue-500 ${
                                        visibleStates[index] ? '' : 'hidden'
                                    }`}
                                    type="checkbox"
                                    id={`checkbox-${index}`}
                                    checked={isChecked}
                                    onChange={() => handleOptionClick(index)}
                                />
                                <div className={`absolute inset-0 bg-blue-500 opacity-20 ${isChecked ? 'block' : 'hidden'}`}></div>
                                <SyntaxHighlighter language="xml">
                                    {codes[index]}
                                </SyntaxHighlighter>
                               
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Page;
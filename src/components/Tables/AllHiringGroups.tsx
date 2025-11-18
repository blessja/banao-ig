import { FC } from "react";
import Button from "../Button/Button";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";

interface AllHiringGroupsProps {}

interface Hiring {
  jobtitle: string;
  expereience: string;
  location: string;
  updates: any[];
}

const AllHiringGroups: FC<AllHiringGroupsProps> = ({}) => {
  const data: Hiring[] = [
    {
      jobtitle: "Front-End Dev",
      expereience: "2-4",
      location: "Remote",
      updates: [],
    },
  ];

  return (
    <div className="flex flex-col w-full px-[4.5rem] py-8 gap-6 2xl:px-[calc(50vw-720px+4.5rem)]">
      <div className="flex justify-between items-center">
        <p className="text-slate-800 text-[1.75rem] font-bold font-inter leading-loose">
          All Hiring Groups
        </p>
        {data.length !== 0 && (
          <div className="inline-block relative group ">
          <Button
          variant="cubic"
          className="relative peer active:bg-[#F8F8F8] active:left-[0.20rem] active:top-[0.20rem] overflow-visible max-w-52 border-black text-sm font-medium font-helvetica-neue leading-tight bg-white w-full border text-black"
      >
          <span className="absolute inset-0 overflow-hidden">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
          </span>
            <p>Create Hiring Group</p>
          </Button>
           <button
           className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
           id="shadow-button"
         ></button>
         </div>
        )}
      </div>
      <div className="border border-gray-200 w-full h-full rounded-lg overflow-hidden">
        <table className="table border-collapse w-full">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="w-[30.86%] border-r border-gray-200 rounded-tl-lg">
                <div className="h-14 px-4 bg-white flex justify-start items-center rounded-tl-lg">
                  Job Title
                </div>
              </th>
              <th className="w-[21.38%] border-r border-gray-200">
                <div className="h-14 px-4 bg-white flex justify-start items-center">
                  Company Details
                </div>
              </th>
              <th className="w-[21.38%] border-r border-gray-200">
                <div className="h-14 px-4 bg-white flex justify-start items-center">
                  Status
                </div>
              </th>
              <th className="w-[21.38%] bg-white"></th>
              <th className="bg-white"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((obj, i) => (
              <tr key={i}>
                <td className="relative group">
                  <div className="w-full h-14 px-4 bg-white flex-col justify-center items-start gap-1 flex">
                 
                    <p className="text-slate-800 px13-md relative group-hover:text-blue-600 transition-colors duration-300" >
                      {obj.jobtitle} {obj.expereience}
                      <span className="absolute left-0 top-full mt-1 w-max max-w-xs bg-black text-white text-sm rounded p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {obj.jobtitle}
                      </span>
                    </p>
                   
                    <p className="text-gray-600 px12-md">
                      Created by you today
                    </p>
                  </div>
                </td>
                <td>
                  <div className="w-full h-14 px-4 bg-white flex-col justify-center items-start gap-1 flex">
                    <p className="text-black px13-md">{obj.location}</p>
                  </div>
                </td>
                <td>
                  <div className="w-full h-14 px-4 bg-white flex-col justify-center items-start gap-1 flex">
                    <div className="px-3 py-1 bg-zinc-100 rounded-2xl justify-start items-center gap-1 flex">
                      <div className="w-2 h-2 bg-zinc-500 rounded-full" />
                      <p className="text-zinc-500 text-xs font-medium font-inter leading-[0.8125rem]">
                        No Updates
                      </p>
                    </div>
                  </div>
                </td>
                <td></td>
                <td>
                  <div className="w-16 h-14 px-4 bg-white border-b border-zinc-100 flex-col justify-center items-start gap-1 inline-flex">
                    <div className="w-8 h-8 relative">
                      <button className="w-8 h-8 left-0 top-0 flex justify-center items-center absolute bg-white rounded-lg border border-zinc-100 hover:bg-gray-100">
                        <EllipsisVerticalIcon className="text-slate-900 size-6" />
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.length === 0 && (
          <div className="flex w-full h-full justify-center items-center pt-14 pb-[4.5rem] border-t border-gray-200">
            <div className="flex flex-col gap-4 justify-center items-center">
              <p className="text-slate-800 text-base font-normal font-inter leading-normal">
                No Ongoing Hiring Groups Yet
              </p>
              <div className="inline-block relative group ">
              <Button className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white bg-slate-800" variant="cubic">
                <p className="text-sm font-medium font-helvetica-neue leading-tight">
                  Create Hiring Group
                </p>
              </Button>
              <button
           className="absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
           id="shadow-button"
         ></button>
         </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllHiringGroups;



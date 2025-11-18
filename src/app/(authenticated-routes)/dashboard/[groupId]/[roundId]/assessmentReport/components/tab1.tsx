import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";
interface TableDataProps {
  data: {
    id: number;
    skill: string;
    percentage: number;
    level: string;
  }[];
}

function convertToArray(data: any) {
  return Object.keys(data).map((key) => ({
    topic: key,
    value: data[key],
  }));
}

const Tab1: React.FC<TableDataProps> = ({ data }) => {
  let skill_data: any = [];

  if (data) {
    skill_data = convertToArray(data);
  }
  return (
    <div className="">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">No.</TableHead>
            <TableHead>Skill</TableHead>
            <TableHead>Percentage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {skill_data && skill_data.length
            ? skill_data.map((row: any, index: number) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <div>
                      <p>{row?.topic}</p>
                      {/* <p className=" text-gray-500 text-xs">{}</p> */}
                    </div>
                  </TableCell>

                  <TableCell>
                    <Progress value={row?.value} />
                  </TableCell>
                </TableRow>
              ))
            : ""}
        </TableBody>
      </Table>
    </div>
  );
};

export default Tab1;

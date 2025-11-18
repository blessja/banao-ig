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
    id?: number;
    skill?: string;
    percentage?: number;
    level?: string;
  }[];
}

const Tab1: React.FC<TableDataProps> = ({ data }) => {
  console.warn("dataaaaa", data);

return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">No.</TableHead>
            <TableHead>Skill</TableHead>
            <TableHead>Percentage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data && data?.length
            ? data?.map((row : any, index : number) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <div>
                      <p>{row?.skill_name}</p>
                      {/* <p className=" text-gray-500 text-xs">{}</p> */}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Progress value={row?.score} />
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

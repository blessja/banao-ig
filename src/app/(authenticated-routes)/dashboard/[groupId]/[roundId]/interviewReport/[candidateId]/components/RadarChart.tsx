"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function MyRadarChart({ radarData }: { radarData: any[] }) {
  return (
    <div className="w-full h-[350px] flex justify-center items-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
          {/* Circular evenly spaced grid */}
          <PolarGrid gridType="circle" stroke="#B6BAC1" />

          {/* Custom Axis labels with value below */}
          <PolarAngleAxis dataKey="subject" radius={50} />

          {/* Ring levels */}

          <PolarRadiusAxis
            domain={[0, 10]}
            tick={false}
            // ticks={[2, 4, 6, 10]}
            tickCount={5}
            axisLine={false}
          />

          {/* Radar area */}
          <Radar
            name="Score"
            dataKey="value"
            stroke="#134AAE"
            fill="#A2C2FC"
            fillOpacity={0.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

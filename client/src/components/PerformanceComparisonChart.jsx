import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const PerformanceComparisonChart = ({ users, onUserSelect }) => {
const chartData = [...users]
  .sort((a, b) => b.bugScore - a.bugScore) // DESCENDING
  .map((user) => ({
    name: user.username,
    previous: user.previousScore,
    current: user.bugScore,
    rawUser: user
  }));


  const handleSelect = (data) => {
    if (data?.rawUser) {
      onUserSelect(data.rawUser);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow h-full flex flex-col">
      <h3 className="text-center font-bold text-[#2B5F82] mb-2">
        Performance Graph
      </h3>

      <div className="flex-1 min-h-[280px] w-full">

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              angle={-35}
              textAnchor="end"
              interval={0}
              height={60}
              tick={{ fontSize: 11 }}
            />
            <YAxis />
            <Tooltip />
            <Legend />

            {/* PREVIOUS SCORE BAR */}
            <Bar
              dataKey="previous"
              fill="#2563EB"
              barSize={14}
              name="Previous Scores"
              onMouseEnter={handleSelect}
              onClick={handleSelect}
            />

            {/* CURRENT SCORE BAR */}
            <Bar
              dataKey="current"
              fill="#F97316"
              barSize={14}
              name="Current Scores"
              onMouseEnter={handleSelect}
              onClick={handleSelect}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="text-center text-sm text-gray-500 mt-4">
        Hover or click a bar to view user details
      </p>
    </div>
  );
};

export default PerformanceComparisonChart;

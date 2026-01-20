import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const COLORS = {
  blocker: "#DC2626",
  critical: "#F97316",
  major: "#F59E0B",
  minor: "#22C55E",
  normal: "#3B82F6"
};

const SeverityPieChart = ({ severity }) => {
  const data = Object.entries(severity).map(([key, value]) => ({
    name: key,
    value
  }));

  return (
    <div className="bg-white rounded-2xl p-6 shadow h-[280px]">
      <h3 className="font-bold text-[#2B5F82] mb-4">
        Bug Severity Breakup
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SeverityPieChart;

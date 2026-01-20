import React, { useMemo, useState } from "react";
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

const LABELS = {
  blocker: "Blocker",
  critical: "Critical",
  major: "Major",
  minor: "Minor",
  normal: "Normal"
};

const SeverityPieChart = ({ severity }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = useMemo(() =>
    Object.entries(severity).map(([key, value]) => ({
      name: LABELS[key],
      key,
      value
    })),
    [severity]);

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="bg-white rounded-2xl p-2 shadow h-full flex flex-col">
      <h3 className="font-bold text-[#2B5F82] w-fit  px-2">
        Bug Severity Breakup
      </h3>

      <div className="flex-1 min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={55}
              outerRadius={83}
              paddingAngle={4}
              activeIndex={activeIndex}
              activeOuterRadius={110}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((entry) => (
                <Cell key={entry.key} fill={COLORS[entry.key]} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => {
                const percent = ((value / total) * 100).toFixed(1);
                return [`${value} (${percent}%)`, name];
              }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                zIndex: 9999
              }}
              wrapperStyle={{ zIndex: 9999 }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* CENTER LABEL */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs text-gray-500">Total Bugs</p>
          <p className="text-2xl font-bold text-[#2B5F82]">
            {total}
          </p>
        </div>
      </div>

      {/* LEGEND */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-xs px-2">
        {data.map((d) => (
          <div key={d.key} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[d.key] }}
            />
            <span className="text-gray-600">
              {d.name}: <b>{d.value}</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeverityPieChart;

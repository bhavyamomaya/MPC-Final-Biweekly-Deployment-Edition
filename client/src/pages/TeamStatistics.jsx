import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Filter } from 'lucide-react';

const TeamStatistics = () => {
  const data = [
    { name: 'Jaypal', score: 288, resolved: 250, pending: 38 },
    { name: 'Rishabh', score: 257, resolved: 240, pending: 17 },
    { name: 'Umakant', score: 256, resolved: 230, pending: 26 },
    { name: 'Anagha', score: 227, resolved: 200, pending: 27 },
    { name: 'Shubham', score: 224, resolved: 210, pending: 14 },
    { name: 'Nikita.S', score: 201, resolved: 180, pending: 21 },
    { name: 'Dhiraj', score: 196, resolved: 170, pending: 26 },
  ];

  return (
    <div className="bg-[#2B5F82] min-h-screen">
      <div className="bg-[#F7F9FB] rounded-3xl p-10 shadow-lg max-h-screen overflow-y-scroll">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#2B5F82]">Team Statistics</h1>
        <div className="flex gap-2">
            <button className="bg-[#2B5F82] hover:bg-[#1E4B6A] text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors">
             <Filter size={16} /> Filter
           </button>
           <button className="bg-white text-[#2B5F82] hover:bg-gray-100 px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors font-medium">
             <Download size={16} /> Export Data
           </button>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl p-6 shadow-md h-[400px] flex flex-col mb-6">
        <h2 className="text-lg font-bold text-[#2B5F82] mb-4">Performance Graph</h2>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{fill: '#6B7280'}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill: '#6B7280'}} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ fill: '#F3F4F6' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="score" fill="#2B5F82" name="Total Score" radius={[4, 4, 0, 0]} barSize={40} />
              <Bar dataKey="resolved" fill="#3A7CA5" name="Resolved Bugs" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="bg-white rounded-2xl p-6 shadow-md flex-1">
        <h2 className="text-lg font-bold text-[#2B5F82] mb-6">Team Member Names</h2>
        <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                   <th className="py-3 px-4 font-semibold rounded-l-lg">Rank</th>
                   <th className="py-3 px-4 font-semibold">Member Name</th>
                   <th className="py-3 px-4 font-semibold">Total Score</th>
                   <th className="py-3 px-4 font-semibold">Resolved</th>
                   <th className="py-3 px-4 font-semibold">Pending</th>
                   <th className="py-3 px-4 font-semibold text-right rounded-r-lg">Efficiency</th>
                 </tr>
               </thead>
               <tbody className="text-sm divide-y divide-gray-100">
                 {data.map((item, index) => (
                   <tr key={index} className="hover:bg-gray-50 transition-colors">
                     <td className="py-4 px-4 text-gray-500 font-medium">#{index + 1}</td>
                     <td className="py-4 px-4 font-semibold text-gray-800">{item.name}</td>
                     <td className="py-4 px-4 font-bold text-[#2B5F82]">{item.score}</td>
                     <td className="py-4 px-4 text-green-600 font-medium">{item.resolved}</td>
                     <td className="py-4 px-4 text-orange-500 font-medium">{item.pending}</td>
                     <td className="py-4 px-4 text-right">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                            {Math.round((item.resolved / item.score) * 100)}%
                        </span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
        </div>
      </div>
      </div>
    </div>
  );
};

export default TeamStatistics;

import React, { useState } from "react";
import users from "../data/dummy.json";
import UserProfileCard from "../components/UserProfileCard";
import SeverityPieChart from "../components/SeverityPieChart";
import PerformanceComparisonChart from "../components/PerformanceComparisonChart";

const TeamStatistics = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);

  return (
    <div className="min-h-screen bg-[#F4F7FB] p-8">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <UserProfileCard user={selectedUser} />
        <SeverityPieChart severity={selectedUser.severity} />
      </div>

      {/* Bottom Chart */}
      <PerformanceComparisonChart
        users={users}
        onUserSelect={setSelectedUser}
      />
    </div>
  );
};

export default TeamStatistics;

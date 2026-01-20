import React, { useState, useEffect } from "react";
import teamMemberScoresData from "../data/TeamMemberScores.json";
import UserProfileCard from "../components/UserProfileCard";
import SeverityPieChart from "../components/SeverityPieChart";
import PerformanceComparisonChart from "../components/PerformanceComparisonChart";

const TeamStatistics = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const transformedUsers = teamMemberScoresData.teamMemberScores.map(
      (member) => ({
        username: member.name,
        avatar: member.image,
        bugScore: member.totalScore,
        previousScore: member.previousScore,
        course: member.courses,
        preference: member.role,
        severity: {
          blocker: member.blocker,
          critical: member.critical,
          major: member.major,
          minor: member.minor,
          normal: member.normal,
        },
      }),
    );

    setUsers(transformedUsers);
    if (transformedUsers.length > 0) {
      setSelectedUser(transformedUsers[0]);
    }
  }, []);

  if (!selectedUser) {
    return <div></div>;
  }

  return (
    <div className="h-screen flex flex-col bg-[#F4F7FB] p-10 gap-4 overflow-y-scroll rounded-3xl">
      <h1 className="font-black text-[28px] leading-[24px] tracking-[-0.005em] text-[#356F92] mb-5 mt-0">
        Team Statistics
      </h1>
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[280px] flex-shrink-0">
        <UserProfileCard user={selectedUser} />
        <SeverityPieChart severity={selectedUser.severity} />
      </div>

      {/* Bottom Chart */}
      <div className="flex-1 min-h-[360px]">
        <PerformanceComparisonChart
          users={users}
          onUserSelect={setSelectedUser}
        />
      </div>
    </div>
  );
};

export default TeamStatistics;

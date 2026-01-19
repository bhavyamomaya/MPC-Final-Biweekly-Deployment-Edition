import { useState } from "react";
import LeaderboardCard from "../components/LeaderBoardCard";
import UserModal from "../components/UserModal";
import teamScoresData from "../data/TeamMemberScores.json";

const Leaderboard = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  // Extract and transform teamMemberScores data
  // Sort by totalScore descending and add rank
  const leaderboardData = teamScoresData.teamMemberScores
    .sort((a, b) => b.totalScore - a.totalScore)
    .map((member, index) => ({
      rank: index + 1,
      name: member.name,
      score: member.totalScore,
      count: member.issueCount,
      issueCount: member.issueCount,
      image: member.image,
      role: member.role,
      courses: member.courses,
      // Include additional data for modal
      blocker: member.blocker,
      critical: member.critical,
      major: member.major,
      normal: member.normal,
      minor: member.minor
    }));

  const topCards = leaderboardData.filter(user => user.rank <= 9);
  const tableData = leaderboardData.filter(user => user.rank > 9);

  return (
    <div className="bg-[#2B5F82] min-h-screen">
      <div className="bg-[#F7F9FB] rounded-3xl p-10 shadow-lg max-h-screen overflow-y-scroll">

        {/* Page Title */}
        <h2 className="text-[#2F6F99] text-3xl font-bold mb-10 ml-12">
          Leaderboard
        </h2>

        {/* Top Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 mb-16 justify-items-center w-full mx-auto">
          {topCards.map(user => (
            <LeaderboardCard
              key={user.rank}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
        </div>

        {/* Table for Rank > 9 */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden w-[90%] mx-auto">

          {/* Table Header */}
          <div className="grid grid-cols-[0.5fr_100px_1fr_0.8fr_1fr] bg-[#BEE0FB] text-[#1E4F6F] font-bold px-6 py-4 border-b-2 border-[#2B5F82]">
            <div>Rank</div>
            <div></div>
            <div>Member Name</div>
            <div className="text-center">Bug Score</div>
            <div className="text-center">Bug Count</div>
          </div>

          {/* Table Rows */}
          {tableData.map(user => (
            <div
              key={user.rank}
              className="grid grid-cols-[0.5fr_100px_1fr_0.8fr_1fr] px-6 py-3 border-b last:border-none items-center hover:bg-slate-50 cursor-pointer"
              onClick={() => setSelectedUser(user)}
            >
              <div className="font-medium">{user.rank}</div>

              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-slate-200">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                  />
                ) : (
                  <span className="text-xs font-bold text-slate-500">
                    {user.name?.split(/[\.\s]/).map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </span>
                )}
              </div>

              <span className="text-black font-medium">
                {user.name}
              </span>

              <div className="text-center font-semibold">
                {user.score}
              </div>

              <div className="text-center font-semibold">
                {user.count}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedUser && (
        <UserModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
};

export default Leaderboard;

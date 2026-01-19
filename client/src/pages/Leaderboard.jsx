import { useState } from "react";
import LeaderboardCard from "../components/LeaderBoardCard";
import UserModal from "../components/UserModal";

const Leaderboard = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  const leaderboardData = [
    { rank: 1, name: "Jaypal.Koli", score: 288, count: "2025-01-10", role: "Sr. Production Engineer", bugsCount: 45, courses: "Advanced System Design; Leadership;" },
    { rank: 2, name: "Rishabh.Kanaujiya", score: 257, count: "2025-01-10", role: "Production Engineer", bugsCount: 38, courses: "Backend Efficiency; Data Structures;" },
    { rank: 3, name: "Umakant.Patil", score: 256, count: "2025-01-10", role: "Production Engineer", bugsCount: 42, courses: "Cloud Infrastructure; AWS Essentials;" },
    { rank: 4, name: "Anagha.Shinde", score: 227, count: "2025-01-11", role: "Production Engineer", bugsCount: 40, courses: "Design User Experiences with Figma; Build Dynamic User Interfaces (UI) for Websites; Design Thinking for Innovation;" },
    { rank: 5, name: "Shubham2.Joshi", score: 224, count: "2025-01-11", role: "Software Engineer", bugsCount: 35, courses: "React Native Patterns; Mobile Architecture;" },
    { rank: 6, name: "Nikita.Sonawane", score: 201, count: "2025-01-11", role: "Quality Analyst", bugsCount: 30, courses: "Automated Testing; Selenium;" },
    { rank: 7, name: "Dhiraj.Kunder", score: 196, count: "2025-01-12", role: "Production Engineer", bugsCount: 28, courses: "DevOps Pipelines; Docker Mastery;" },
    { rank: 8, name: "Nikita.Suhane", score: 195, count: "2025-01-12", role: "Product Manager", bugsCount: 25, courses: "Agile Scrum Master; Product Lifecycle;" },
    { rank: 9, name: "Anushree1.Shukla", score: 165, count: "2025-01-12", role: "UI Designer", bugsCount: 20, courses: "Visual Hierarchy; Color Theory;" },

    { rank: 10, name: "Avinash10.Gupta", score: 156, count: "2025-01-13", role: "Production Engineer", bugsCount: 18 },
    { rank: 11, name: "Mridul.Upadhya", score: 144, count: "2025-01-13", role: "Frontend Developer", bugsCount: 15 },
    { rank: 12, name: "Vishnu1.Menon", score: 142, count: "2025-01-13", role: "Backend Developer", bugsCount: 12 },
    { rank: 13, name: "Bhavya.Momaya", score: 135, count: "2025-01-13", role: "Production Engineer", bugsCount: 10 },
    { rank: 10, name: "Avinash10.Gupta", score: 156, count: "2025-01-13", role: "Production Engineer", bugsCount: 18 },
    { rank: 11, name: "Mridul.Upadhya", score: 144, count: "2025-01-13", role: "Frontend Developer", bugsCount: 15 },
    { rank: 12, name: "Vishnu1.Menon", score: 142, count: "2025-01-13", role: "Backend Developer", bugsCount: 12 },
    { rank: 13, name: "Bhavya.Momaya", score: 135, count: "2025-01-13", role: "Production Engineer", bugsCount: 10 },
  ];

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
              className="grid grid-cols-[0.5fr_100px_1fr_0.8fr_1fr] px-6 py-4 border-b last:border-none items-center hover:bg-slate-50 cursor-pointer"
              onClick={() => setSelectedUser(user)}
            >
              <div className="font-medium">{user.rank}</div>

              <div className="w-8 h-8 rounded-full overflow-hidden">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                  alt={user.name}
                />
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

import React from "react";

const UserProfileCard = ({ user }) => {
  const scoreDiff = user.bugScore - user.previousScore;

  return (
    <div className="bg-white rounded-2xl shadow p-4 h-full">
      <div className="flex gap-5 h-full items-center">

        {/* LEFT: Large Square Image */}
        <div className="w-[180px] h-[180px] rounded-xl overflow-hidden border shadow-sm flex-shrink-0">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT: Content */}
        <div className="flex flex-col h-full justify-center">

          {/* User Info */}
          <h2 className="text-lg font-bold text-[#2B5F82] leading-tight">
            {user.username}
          </h2>

          <p className="text-sm text-gray-600 mt-2 leading-snug">
            <span className="font-semibold text-gray-800">Course:</span>{" "}
            {user.course}
          </p>

          <p className="text-sm text-gray-600 mt-1">
            <span className="font-semibold text-gray-800">Preference:</span>{" "}
            {user.preference}
          </p>

          {/* Scores — moved UP & made bigger */}
          <div className="flex items-center gap-6 mt-4">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Current Score
              </p>
              <p className="text-3xl font-bold text-gray-900 leading-none">
                {user.bugScore}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Previous
              </p>
              <p className="text-sm text-gray-600">
                {user.previousScore}
              </p>
            </div>

            <div
              className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                scoreDiff >= 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {scoreDiff >= 0 ? "+" : ""}
              {scoreDiff}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;

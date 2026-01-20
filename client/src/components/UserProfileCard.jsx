import React from "react";

const UserProfileCard = ({ user }) => {
  const scoreDiff = user.bugScore - user.previousScore;

  return (
    <div className="bg-white rounded-2xl p-6 shadow flex gap-6 items-center">
      <img
        src={user.avatar}
        alt={user.username}
        className="w-24 h-24 rounded-full border object-cover"
      />

      <div className="flex-1">
        <h2 className="text-xl font-bold text-[#2B5F82]">
          {user.username}
        </h2>

        <p className="text-sm text-gray-500">
          Course: {user.course}
        </p>
        <p className="text-sm text-gray-500">
          Preference: {user.preference}
        </p>

        <div className="flex gap-6 mt-4">
          <div>
            <p className="text-xs text-gray-400">Current Score</p>
            <p className="text-lg font-bold">{user.bugScore}</p>
          </div>

          <div>
            <p className="text-xs text-gray-400">Previous</p>
            <p className="text-sm">{user.previousScore}</p>
          </div>

          <div
            className={`text-lg font-bold ${
              scoreDiff >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {scoreDiff >= 0 ? "+" : ""}
            {scoreDiff}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;

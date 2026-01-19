'use client';

import React, { useState } from 'react';
import teamActivitiesData from '../data/teamActivities.json';

// Get activities and sanity count from JSON file
const activities = teamActivitiesData.activities;
const sanityCount = teamActivitiesData.sanityCount;

export default function TeamActivities() {
  const [selectedActivity, setSelectedActivity] = useState(0);

  return (
    <div className='bg-[#2B5F82] h-screen '>
      <div className="w-fulloverflow-y-scroll bg-[#F5F6FA] rounded-l-[50px] shadow-[0px_4px_7.5px_rgba(0,0,0,0.3)] p-[30px_40px] box-border relative overflow-hidden">
        {/* Title */}
        <h1 className="font-black text-[28px] leading-[24px] tracking-[-0.005em] text-[#356F92] mb-5 mt-0">
          Team Activities
        </h1>

        {/* Stats Card */}
        <div className="box-border w-full max-w-[650px] h-auto min-h-[100px] bg-white border border-black/20 shadow-[0px_4px_4px_rgba(0,0,0,0.25)] rounded-[30px] px-10 pt-4 pb-5 mb-[25px]">
          <div className="font-semibold text-[18px] leading-[24px] text-black mb-2.5">
            Count of Sanity:
          </div>

          <div className="flex gap-[30px] flex-wrap">
            {/* MPC */}
            <div>
              <div className="font-normal text-[16px] leading-[20px] text-black mb-[6px]">
                MPC
              </div>
              <div className="w-[120px] h-7 bg-[#EC6E29] rounded-[0px_30px_30px_30px] flex items-center justify-center">
                <span className="font-bold text-[16px] leading-[20px] text-white">
                  {sanityCount.mpc}
                </span>
              </div>
            </div>

            {/* NaMo Engagements */}
            <div>
              <div className="font-normal text-[16px] leading-[20px] text-black mb-[6px]">
                NaMo Engagements
              </div>
              <div className="w-[120px] h-6 bg-[#47D764] rounded-[0px_30px_30px_30px] flex items-center justify-center">
                <span className="font-bold text-[16px] leading-[20px] text-white">
                  {sanityCount.namoEngagements}
                </span>
              </div>
            </div>

            {/* JioJoin */}
            <div>
              <div className="font-normal text-[16px] leading-[20px] text-black mb-[6px]">
                JioJoin
              </div>
              <div className="w-[130px] h-[26px] bg-[#88237C] rounded-[0px_30px_30px_30px] flex items-center justify-center">
                <span className="font-bold text-[16px] leading-[20px] text-white">
                  {sanityCount.jioJoin}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area - Responsive flex */}
        <div className="flex gap-5 w-full h-[69vh] ">
          {/* Table */}
          <div className="w-[350px] min-w-[300px] h-full border border-black/20 shadow-[0px_2px_12.3px_rgba(0,0,0,0.11)] rounded-[10px] overflow-hidden flex flex-shrink-0">
            {/* Rank Column */}
            <div className="w-[70px] flex-shrink-0 flex flex-col">
              {/* Header */}
              <div className="box-border w-[70px] h-[60px] bg-[#E3F5FF] border-b-2 border-[#356F92] flex items-center justify-center">
                <span className="font-normal text-[14px] leading-[20px] text-black">
                  Rank
                </span>
              </div>

              {/* Rank Rows */}
              {activities.map((_, index) => (
                <div
                  key={index}
                  className={`box-border w-[70px] h-[48px] border-b border-[#E0E0E0] flex items-center justify-center cursor-pointer ${selectedActivity === index ? 'bg-[#356F92]' : 'bg-white'
                    }`}
                  onClick={() => setSelectedActivity(index)}
                >
                  <span
                    className={`text-[14px] leading-[20px] ${selectedActivity === index ? 'font-black text-white' : 'font-normal text-black'
                      }`}
                  >
                    {index + 1}
                  </span>
                </div>
              ))}
            </div>

            {/* Activities Column */}
            <div className="w-[280px] flex-shrink-0 flex flex-col">
              {/* Header */}
              <div className="box-border w-[280px] h-[60px] bg-[#E3F5FF] border-b-2 border-[#356F92] flex items-center justify-center">
                <span className="font-normal text-[14px] leading-[20px] text-black">
                  All Activities
                </span>
              </div>

              {/* Activity Rows */}
              {activities.map((activity, index) => (
                <div
                  key={activity.id}
                  className={`box-border w-[280px] h-[48px] border-b border-[#E0E0E0] flex items-center justify-center cursor-pointer ${selectedActivity === index ? 'bg-[#356F92]' : 'bg-white'
                    }`}
                  onClick={() => setSelectedActivity(index)}
                >
                  <span
                    className={`text-[14px] leading-[20px] text-center ${selectedActivity === index ? 'font-black text-white' : 'font-normal text-black'
                      }`}
                  >
                    {activity.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Details Panel */}
          <div className="box-border flex-1 min-w-[300px] max-w-full max-h-full bg-white border border-black/20 shadow-[0px_2px_12.3px_rgba(0,0,0,0.11)] rounded-[10px] px-5 pt-6 pb-3 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:bg-[#c2dbec] [&::-webkit-scrollbar-thumb]:rounded-full ">
            {/* Title */}
            <h2 className="font-black text-[14px] leading-[20px] text-black mb-4 mt-0">
              {activities[selectedActivity]?.title}
            </h2>

            {/* Banner Image Placeholder */}
            <div className="w-full h-[140px] bg-gradient-to-br from-[#4A90A4] to-[#356F92] rounded-[10px] mb-4 flex items-center justify-center">
              <span className="text-[20px] font-bold text-white">
                {activities[selectedActivity]?.name}
              </span>
            </div>

            {/* Description */}
            <p className="font-normal text-[13px] leading-[20px] text-center text-black mb-4">
              {activities[selectedActivity]?.description}
            </p>

            {/* Activity Details Section */}
            <h3 className="font-semibold text-[16px] leading-[20px] text-[#356F92] mb-3 mt-0">
              Activity Details
            </h3>

            <div className="font-normal text-[13px] leading-[20px] text-black whitespace-pre-line">
              {activities[selectedActivity]?.details}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
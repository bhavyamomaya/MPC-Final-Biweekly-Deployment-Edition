import React from 'react';
import { Menu } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import teamPhoto from '../assets/team_photo.jpg';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="h-screen w-full bg-white flex flex-col font-sans overflow-hidden">
            {/* Header Section */}
            <header className="w-full ">
                <div className="px-10 py-2 flex items-center justify-center">
                    <div className="flex items-center gap-6 text-center ">
                        <span className=" text-[#2B5F82] text-3xl font-bold">MP's CORNER  BIWEEKLY</span>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center justify-between px-10  min-h-0">

                {/* Team Photo Container - Taking maximum available space */}
                <div className="w-full flex-1 flex items-center justify-center min-h-0 relative group">
                    <Link to="/leaderboard" className="w-full h-full relative p-1 block cursor-pointer">
                        {/* Figma-style selection/border effect */}
                        <div className="absolute inset-0 border-[1px] border-[#4A90E2] opacity-30 rounded-sm pointer-events-none"></div>
                        <img
                            src={teamPhoto}
                            alt="MP's Corner Team"
                            className="w-full h-full object-cover rounded-lg shadow-sm"
                        />
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default Landing;

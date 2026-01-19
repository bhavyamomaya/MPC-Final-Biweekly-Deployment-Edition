import React from 'react';
import { X } from 'lucide-react';

const UserModal = ({ user, onClose }) => {
    if (!user) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
            <div
                className="bg-white rounded-3xl p-8 w-full max-w-md relative shadow-2xl animate-in fade-in zoom-in duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-black hover:text-gray-700 transition-colors"
                >
                    <X size={24} strokeWidth={3} />
                </button>

                {/* Avatar Section with Pink Glow */}
                <div className="flex flex-col items-center mb-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-pink-200 rounded-full blur-xl opacity-70 transform scale-110"></div>
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-sm relative z-10">
                            <img
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                                alt={user.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Name & Role */}
                <div className="text-center mb-6">
                    <h3 className="text-[#3A7CA5] font-bold text-2xl mb-1">{user.name}</h3>
                    <p className="text-black font-medium">{user.role || 'Production Engineer'}</p>
                    <p className="text-[13px] text-gray-400 mt-1 uppercase tracking-wide">{user.constituency || 'Mumbai'}</p>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>

                {/* Bug Score */}
                <div className="text-center mb-6">
                    <p className="text-gray-500 font-bold mb-1">Bug Score : <span className="text-gray-500">{user.score}</span></p>
                </div>

                {/* Stats & Courses */}
                <div className="space-y-4 text-black">
                    <div>
                        <span className="font-bold">No. of bugs : </span>
                        <span>{user.bugsCount || 40}</span>
                    </div>

                    <div>
                        <span className="font-bold block mb-1">Courses:</span>
                        <p className="text-black leading-relaxed">
                            {user?.courses?.split(';').map((course, index) => (
                                <span key={index} className="block">
                                    {course.trim()}
                                </span>
                            )) || 'Design User Experiences with Figma; Build Dynamic User Interfaces (UI) for Websites; Design Thinking for Innovation;'}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserModal;

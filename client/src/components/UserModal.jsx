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

                {/* Avatar Section with Vibrant Glow */}
                <div className="flex flex-col items-center mb-4">
                    <div className="relative">
                        {/* Soft multi-layered vibrant glow */}
                        <div className="absolute -inset-2 bg-gradient-to-tr from-purple-600/40 via-pink-500/30 to-cyan-300/30 rounded-full blur-xl scale-110"></div>
                        <div className="absolute -inset-2 bg-gradient-to-tr from-purple-400/50 to-pink-300/50 rounded-full blur-xl animate-pulse duration-3000"></div>

                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg relative z-10 bg-slate-100 flex items-center justify-center">
                            {user.image ? (
                                <img
                                    src={user.image}
                                    alt={user.name}
                                    className="w-full h-full object-cover rounded-full"
                                />
                            ) : (
                                <span className="text-3xl font-bold text-slate-400">
                                    {user.name?.split(/[\.\s]/).map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Name & Role */}
                <div className="text-center mb-4">
                    <h3 className="text-[#3A7CA5] font-bold text-2xl mb-1">{user.name}</h3>
                    <p className="text-gray-600 text-sm">Preference: {user.role}</p>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gray-200 mb-4"></div>

                {/* Bug Score */}
                <div className="text-center mb-6">
                    <span className="font-bold">Bug Score: </span>
                    <span>{user.score}</span>
                </div>

                {/* Stats & Courses */}
                <div>
                    <div>
                        <span className="font-bold">No. of bugs: </span>
                        <span>{user.issueCount}</span>
                    </div>

                    <div>
                        <span className="font-bold">Courses: </span>
                        <ul className="text-gray-800 leading-relaxed list-disc pl-5">
                            {(user.courses ||
                                'Design User Experiences with Figma; Build Dynamic User Interfaces (UI) for Websites; Design Thinking for Innovation;'
                            )
                                .split(';')
                                .filter(course => course.trim() !== '')
                                .map((course, index) => (
                                    <li key={index}>{course.trim()}</li>
                                ))}
                        </ul>


                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserModal;

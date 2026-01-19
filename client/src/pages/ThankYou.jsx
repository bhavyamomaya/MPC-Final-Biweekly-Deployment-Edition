import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Heart, Sparkles, Award } from 'lucide-react';

const ThankYou = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#2B5F82] flex items-center justify-center p-4 overflow-hidden relative">
            {/* Animated Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-[#3A7CA5] rounded-full blur-[100px] opacity-20 animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#EC6E29] rounded-full blur-[120px] opacity-10 animate-pulse delay-700"></div>

            <div className="max-w-md w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-[40px] p-10 text-center shadow-2xl relative z-10 animate-in fade-in zoom-in duration-700">
                {/* Icon Animation */}
                <div className="mb-8 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-150 animate-pulse"></div>
                        <div className="w-24 h-24 bg-gradient-to-tr from-[#3A7CA5] to-[#2B5F82] rounded-full flex items-center justify-center shadow-inner relative z-10 animate-bounce cursor-default">
                            <Heart className="text-white fill-white" size={40} />
                        </div>
                        <Sparkles className="absolute -top-2 -right-2 text-[#EC6E29] animate-spin-slow" size={24} />
                        <Award className="absolute -bottom-2 -left-2 text-[#47D764] animate-bounce delay-150" size={24} />
                    </div>
                </div>

                <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
                    Thank You!
                </h1>

                <p className="text-blue-100/80 text-lg mb-10 leading-relaxed font-medium">
                    You have successfully logged out. We appreciate your contributions to the team's success today!
                </p>

                <div className="space-y-4">
                    <button
                        onClick={() => navigate('/')}
                        className="w-full bg-[#EC6E29] hover:bg-[#d95d1d] text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#EC6E29]/20"
                    >
                        <LogIn size={20} />
                        Enter Again
                    </button>

                    <button
                        onClick={() => window.open('https://www.narendramodi.in/', '_blank')}
                        className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-2xl transition-all border border-white/10"
                    >
                        Visit Official Product
                    </button>
                </div>

                <div className="mt-12 opacity-40">
                    <p className="text-xs text-white uppercase tracking-[0.2em]">TeamBoard Project</p>
                </div>
            </div>

            {/* Floating Sparkles */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="absolute text-white/20 animate-float"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${i * 1.5}s`,
                        animationDuration: `${5 + Math.random() * 5}s`
                    }}
                >
                    <Sparkles size={16 + Math.random() * 20} />
                </div>
            ))}

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-40px) rotate(20deg); }
                }
                .animate-float {
                    animation: float linear infinite;
                }
                .animate-spin-slow {
                    animation: spin 8s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default ThankYou;

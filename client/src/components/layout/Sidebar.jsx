import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2, LogOut, Award, LayoutGrid, Sparkles } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navItems = [
    {
      path: '/',
      label: 'Leaderboard',
      icon: Award
    },
    {
      path: '/activities',
      label: 'Team Activities',
      icon: Users
    },
    {
      path: '/statistics',
      label: 'Team Statistics',
      icon: BarChart2
    },
  ];

  return (
    <div className="w-80 bg-[#2B5F82] text-white flex flex-col h-screen fixed md:relative z-10 shrink-0">
      {/* User Profile Section */}
      <div className="p-6 flex flex-col items-center border-b border-[#3A7CA5]">
        <div className="w-16 h-16 rounded-full bg-slate-200 mb-3 overflow-hidden">
           {/* Placeholder Avatar */}
           <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 24 24">
             <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
           </svg>
        </div>
        <h3 className="font-semibold text-lg">Nikita Suhane</h3>
        <p className="text-xs text-blue-100 opacity-80">Presenter</p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-5 py-3 rounded-lg transition-colors ${
                active 
                  ? 'bg-[#1E4B6A] text-white shadow-sm' 
                  : 'text-blue-100 hover:bg-[#326B91] hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      <div className="p-4border-[#3A7CA5]">
         <button className="flex items-center gap-3 px-5 py-3 w-full text-blue-100 hover:text-white hover:bg-[#326B91] rounded-lg transition-colors">
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
         </button>
      </div>
      </nav>

      {/* Logout */}
    </div>
  );
};

export default Sidebar;

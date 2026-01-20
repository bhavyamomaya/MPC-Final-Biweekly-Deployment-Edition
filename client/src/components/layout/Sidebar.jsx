import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart2, LogOut, Award, LayoutGrid, Sparkles } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navItems = [
    {
      path: '/leaderboard',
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
    <div className="w-72 bg-[#2B5F82] text-white flex flex-col h-screen fixed md:relative z-10 shrink-0">
      {/* User Profile Section */}
      <div className="p-6 flex flex-col items-center border-b border-[#3A7CA5]">
        <div className="w-16 h-16 rounded-full bg-slate-200 mb-3 overflow-hidden">
          {/* Placeholder Avatar */}
          <img
            src="/MPC leaders image/Nikita.Suhane.png"
            alt=""
            className="w-full h-full object-cover"
          />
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
              className={`flex items-center gap-3 px-5 py-3 rounded-lg transition-colors ${active
                ? 'bg-[#1E4B6A] text-white shadow-sm'
                : 'text-blue-100 hover:bg-[#326B91] hover:text-white'
                }`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => navigate('/thank-you')}
          className="flex items-center gap-3 px-5 py-3 w-full text-blue-100 hover:text-white hover:bg-[#326B91] rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Exit</span>
        </button>
      </nav>

      {/* Logout */}
    </div>
  );
};

export default Sidebar;

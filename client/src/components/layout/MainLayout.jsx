import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const MainLayout = () => {
  return (
    <div className="flex bg-[#2B5F82] h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <main className="flex-1 h-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

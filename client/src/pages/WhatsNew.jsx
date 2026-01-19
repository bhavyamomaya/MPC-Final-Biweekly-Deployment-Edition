import React from 'react';

const WhatsNew = () => {
  return (
    <div className="flex flex-col gap-6 h-full">
      <h1 className="text-2xl font-bold text-white">What's New</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Featured Update */}
         <div className="bg-white rounded-3xl overflow-hidden shadow-lg col-span-1 lg:col-span-2 relative h-96">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80" 
              alt="Team Collaboration" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
               <span className="bg-[#F97316] text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider mb-2 inline-block">Featured</span>
               <h2 className="text-3xl font-bold mb-2">MP'S CORNER BIWEEKLY</h2>
               <p className="text-gray-200 max-w-2xl">Check out the latest updates from the management team and see what's coming next for the platform.</p>
            </div>
         </div>

         {/* Update Card 1 */}
         <div className="bg-white rounded-2xl p-8 shadow-md flex flex-col justify-center items-center text-center">
             <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
             </div>
             <h3 className="text-xl font-bold text-[#2B5F82] mb-2">New Documentation</h3>
             <p className="text-gray-500 mb-6">We have updated the generic documentation for the new API endpoints.</p>
             <button className="text-[#3A7CA5] font-semibold hover:underline">Read More</button>
         </div>

         {/* Update Card 2 */}
         <div className="bg-white rounded-2xl p-8 shadow-md flex flex-col justify-center items-center text-center">
             <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
             </div>
             <h3 className="text-xl font-bold text-[#2B5F82] mb-2">System Maintenance</h3>
             <p className="text-gray-500 mb-6">Scheduled maintenance for this weekend. Please save your work.</p>
             <button className="text-[#3A7CA5] font-semibold hover:underline">View Schedule</button>
         </div>
      </div>
    </div>
  );
};

export default WhatsNew;

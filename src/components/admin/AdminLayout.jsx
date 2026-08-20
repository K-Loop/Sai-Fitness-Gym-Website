import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { Menu, X, Dumbbell } from 'lucide-react';

export default function AdminLayout({ activeTab, setActiveTab, adminUser, onLogout, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigateToTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#080808] font-sans flex text-white">
      
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <AdminSidebar
          activeTab={activeTab}
          setActiveTab={handleNavigateToTab}
          adminUser={adminUser}
          onLogout={onLogout}
        />
      </div>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-sm">
          <div className="relative animate-fade-in">
            <AdminSidebar
              activeTab={activeTab}
              setActiveTab={handleNavigateToTab}
              adminUser={adminUser}
              onLogout={onLogout}
            />
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 left-[17rem] p-2 text-white/60 hover:text-white cursor-pointer bg-[#181818] border border-white/10 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-grow flex flex-col lg:pl-64 min-w-0 transition-all duration-300">
        
        {/* Mobile Top Bar */}
        <div className="lg:hidden h-14 bg-[#0A0A0A] text-white flex items-center justify-between px-4 border-b border-white/5 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-[#22C55E]" />
            <span className="font-sans text-sm tracking-[0.1em] font-bold">SAI FITNESS</span>
          </div>
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 border border-white/10 text-white/60 hover:text-[#22C55E] hover:bg-white/5 cursor-pointer rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Header */}
        <AdminHeader
          adminUser={adminUser}
          onLogout={onLogout}
          onNavigateToTab={handleNavigateToTab}
        />

        {/* Content Area */}
        <main className="p-4 md:p-6 lg:p-8 flex-grow">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

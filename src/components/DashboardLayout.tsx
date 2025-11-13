// src/components/DashboardLayout.tsx
import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl p-8 space-y-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;

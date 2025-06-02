
import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import TeacherSidebar from './TeacherSidebar';
import TeacherHeader from './TeacherHeader';
import { useIsMobile } from '@/hooks/use-mobile';

const TeacherLayout: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(isMobile);

  useEffect(() => {
    setIsCollapsed(isMobile);
  }, [isMobile]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  if (!isAuthenticated || user?.role !== 'teacher') {
    return <Navigate to="/teacher/login" />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <TeacherSidebar 
        isMobile={isMobile}
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
      />
      
      <div className={`flex flex-col flex-1 transition-all duration-300 ${
        isMobile 
          ? 'ml-0' 
          : isCollapsed 
            ? 'ml-[80px]' 
            : 'ml-[280px]'
      }`}>
        <TeacherHeader toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto p-2 sm:p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;

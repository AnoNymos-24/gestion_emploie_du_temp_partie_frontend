
import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import StudentHeader from './StudentHeader';
import StudentSidebar from './StudentSidebar';

const StudentLayout: React.FC = () => {
  const isAuthenticated = true; // Simulation pour la démo
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(isMobile);

  useEffect(() => {
    setIsCollapsed(isMobile);
  }, [isMobile]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  if (!isAuthenticated) {
    return <Navigate to="/student/login" />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar 
        isMobile={isMobile}
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
      />
      
      <div className={cn(
        "flex flex-col flex-1 transition-all duration-300",
        !isMobile && !isCollapsed && "ml-64",
        !isMobile && isCollapsed && "ml-16"
      )}>
        <StudentHeader toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;

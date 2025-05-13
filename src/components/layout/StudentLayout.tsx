
import React, { useState, useEffect } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import StudentHeader from './StudentHeader';
import StudentSidebar from './StudentSidebar';

const StudentLayout: React.FC = () => {
  // Dans un environnement de production, vérifiez si l'étudiant est authentifié
  const isAuthenticated = true; // Simulation pour la démo
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(isMobile);
  const location = useLocation();

  // Mettre à jour l'état réduit quand la taille de l'écran change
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
      
      <div className={`flex flex-col flex-1 transition-all duration-300 ${isCollapsed ? 'ml-[80px]' : 'ml-[250px]'} ${isMobile && isCollapsed ? 'ml-0' : ''}`}>
        <StudentHeader toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;

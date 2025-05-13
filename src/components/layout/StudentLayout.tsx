
import React, { useState, useEffect } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import StudentHeader from './StudentHeader';
import StudentSidebar from './StudentSidebar';

const StudentLayout: React.FC = () => {
  // Dans un environnement de production, vérifiez si l'étudiant est authentifié
  const isAuthenticated = true; // Simulation pour la démo
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(true); // Par défaut, le menu est réduit sur mobile
  const location = useLocation();

  // Mettre à jour l'état réduit quand la taille de l'écran change
  useEffect(() => {
    // Sur mobile, le menu est toujours replié par défaut
    setIsCollapsed(true);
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
      
      <div className={`flex flex-col flex-1 transition-all duration-300 ${
        isCollapsed ? (isMobile ? 'ml-0' : 'ml-[60px]') : 'ml-[220px]'
      }`}>
        <StudentHeader toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto p-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;

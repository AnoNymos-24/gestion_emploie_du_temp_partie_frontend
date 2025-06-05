
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  MessageSquare, 
  FolderOpen, 
  ClipboardList, 
  UserCheck, 
  GraduationCap, 
  BookOpen,
  BarChart3,
  Menu, 
  X
} from 'lucide-react';
import { useAuth } from '../AuthContext';

interface SidebarItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  notification?: number;
}

const sidebarItems: SidebarItem[] = [
  {
    title: 'Tableau de Bord',
    icon: LayoutDashboard,
    path: '/teacher/dashboard',
    notification: 0
  },
  {
    title: 'Mes Étudiants',
    icon: Users,
    path: '/teacher/students',
    notification: 0
  },
  {
    title: 'Planification',
    icon: ClipboardList,
    path: '/teacher/planning',
    notification: 2
  },
  {
    title: 'Messagerie',
    icon: MessageSquare,
    path: '/teacher/messages',
    notification: 5
  },
  {
    title: 'Ressources',
    icon: FolderOpen,
    path: '/teacher/resources',
    notification: 0
  },
  {
    title: 'Emploi du Temps',
    icon: Calendar,
    path: '/teacher/schedule',
    notification: 1
  },
  {
    title: 'Présences',
    icon: UserCheck,
    path: '/teacher/attendance',
    notification: 0
  },
  {
    title: 'Notes',
    icon: GraduationCap,
    path: '/teacher/grades',
    notification: 3
  },
  {
    title: 'Programme',
    icon: BookOpen,
    path: '/teacher/curriculum',
    notification: 0
  },
  {
    title: 'Statistiques',
    icon: BarChart3,
    path: '/teacher/statistics',
    notification: 0
  }
];

interface TeacherSidebarProps {
  isMobile: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const TeacherSidebar: React.FC<TeacherSidebarProps> = ({ isMobile, isCollapsed, setIsCollapsed }) => {
  const location = useLocation();
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && !isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-slate-900 to-slate-800 border-r shadow-lg transition-all duration-300",
        isMobile ? "w-[320px]" : isCollapsed ? "w-[80px]" : "w-[300px]",
        isMobile && isCollapsed && "hidden"
      )}>
        {/* Header */}
        <div className="flex h-16 items-center border-b border-slate-700 px-4">
          <Button
            variant="ghost"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="mr-2 px-2 text-slate-100 hover:bg-slate-700 hover:text-white"
          >
            {isMobile && !isCollapsed ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          {(!isCollapsed || isMobile) && (
            <div className="flex flex-col">
              <h1 className="text-sm md:text-lg font-bold text-white">TIME UNIVERSITY</h1>
              <p className="text-xs text-slate-300">Portail Enseignant</p>
            </div>
          )}
        </div>

        {/* User Info */}
        {(!isCollapsed || isMobile) && (
          <div className="p-4 border-b border-slate-700 bg-slate-800/50">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-slate-300 truncate">Enseignant</p>
                <p className="text-xs text-slate-400 truncate">Mathématiques & Physique</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <ScrollArea className="flex-1">
          <div className="space-y-1 py-2 px-2">
            {sidebarItems.map((item) => (
              <Button
                key={item.title}
                variant="ghost"
                className={cn(
                  "w-full justify-start text-slate-100 hover:bg-slate-700 hover:text-white text-sm md:text-base h-12 relative group transition-all duration-200",
                  location.pathname === item.path && "bg-slate-700 text-white shadow-md"
                )}
                asChild
                onClick={() => isMobile && setIsCollapsed(true)}
              >
                <Link to={item.path}>
                  <div className="flex items-center w-full">
                    <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                    {(!isCollapsed || isMobile) && (
                      <>
                        <span className="truncate flex-1 text-left">{item.title}</span>
                        {item.notification && item.notification > 0 && (
                          <Badge 
                            variant="destructive" 
                            className="ml-2 bg-orange-500 hover:bg-orange-600 text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center"
                          >
                            {item.notification}
                          </Badge>
                        )}
                      </>
                    )}
                  </div>
                  {isCollapsed && item.notification && item.notification > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 bg-orange-500 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {item.notification}
                    </Badge>
                  )}
                </Link>
              </Button>
            ))}
          </div>
        </ScrollArea>

        {/* Footer */}
        {(!isCollapsed || isMobile) && (
          <div className="p-4 border-t border-slate-700">
            <div className="text-center">
              <p className="text-xs text-slate-400">Semestre actuel</p>
              <p className="text-sm font-semibold text-white">S2 - 2023/2024</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TeacherSidebar;

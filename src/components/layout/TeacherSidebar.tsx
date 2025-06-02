
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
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
  ChevronDown, 
  ChevronRight,
  X
} from 'lucide-react';
import { useAuth } from '../AuthContext';

interface SidebarItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  submenu?: { title: string; path: string; }[];
}

const sidebarItems: SidebarItem[] = [
  {
    title: 'Tableau de Bord',
    icon: LayoutDashboard,
    path: '/teacher/dashboard'
  },
  {
    title: 'Mes Étudiants',
    icon: Users,
    path: '/teacher/students'
  },
  {
    title: 'Planification',
    icon: ClipboardList,
    path: '/teacher/planning',
    submenu: [
      { title: 'Devoirs & TD', path: '/teacher/assignments' },
      { title: 'Travaux Pratiques', path: '/teacher/practicals' },
      { title: 'Rattrapages', path: '/teacher/makeup-exams' }
    ]
  },
  {
    title: 'Messagerie',
    icon: MessageSquare,
    path: '/teacher/messages'
  },
  {
    title: 'Ressources',
    icon: FolderOpen,
    path: '/teacher/resources'
  },
  {
    title: 'Emploi du Temps',
    icon: Calendar,
    path: '/teacher/schedule'
  },
  {
    title: 'Présences',
    icon: UserCheck,
    path: '/teacher/attendance'
  },
  {
    title: 'Notes',
    icon: GraduationCap,
    path: '/teacher/grades'
  },
  {
    title: 'Programme',
    icon: BookOpen,
    path: '/teacher/curriculum'
  },
  {
    title: 'Statistiques',
    icon: BarChart3,
    path: '/teacher/statistics'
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
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (title: string) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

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
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-blue-900 to-blue-800 border-r shadow-lg transition-all duration-300",
        isMobile ? "w-[300px]" : isCollapsed ? "w-[80px]" : "w-[280px]",
        isMobile && isCollapsed && "hidden"
      )}>
        {/* Header */}
        <div className="flex h-16 items-center border-b border-blue-700 px-4">
          <Button
            variant="ghost"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="mr-2 px-2 text-blue-100 hover:bg-blue-700 hover:text-white"
          >
            {isMobile && !isCollapsed ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          {(!isCollapsed || isMobile) && (
            <div className="flex flex-col">
              <h1 className="text-sm md:text-lg font-bold text-white">TIME UNIVERSITY</h1>
              <p className="text-xs text-blue-200">Portail Enseignant</p>
            </div>
          )}
        </div>

        {/* User Info */}
        {(!isCollapsed || isMobile) && (
          <div className="p-4 border-b border-blue-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold text-sm">
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-blue-200 truncate">Enseignant</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <ScrollArea className="flex-1">
          <div className="space-y-1 py-2 px-2">
            {sidebarItems.map((item) => (
              <div key={item.title}>
                {item.submenu ? (
                  <>
                    <Button
                      variant="ghost"
                      className={cn(
                        "w-full justify-start text-blue-100 hover:bg-blue-700 hover:text-white text-sm md:text-base",
                        location.pathname.startsWith(item.path) && "bg-blue-700 text-white"
                      )}
                      onClick={() => toggleSubmenu(item.title)}
                    >
                      <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                      {(!isCollapsed || isMobile) && (
                        <>
                          <span className="flex-1 text-left truncate">{item.title}</span>
                          {openSubmenus[item.title] ? (
                            <ChevronDown className="h-4 w-4 flex-shrink-0" />
                          ) : (
                            <ChevronRight className="h-4 w-4 flex-shrink-0" />
                          )}
                        </>
                      )}
                    </Button>
                    {(!isCollapsed || isMobile) && openSubmenus[item.title] && (
                      <div className="pl-6 space-y-1 mt-1">
                        {item.submenu.map((subItem) => (
                          <Button
                            key={subItem.path}
                            variant="ghost"
                            className={cn(
                              "w-full justify-start text-blue-200 hover:bg-blue-700 hover:text-white text-sm",
                              location.pathname === subItem.path && "bg-blue-700 text-white"
                            )}
                            asChild
                            onClick={() => isMobile && setIsCollapsed(true)}
                          >
                            <Link to={subItem.path}>
                              <span className="truncate">{subItem.title}</span>
                            </Link>
                          </Button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start text-blue-100 hover:bg-blue-700 hover:text-white text-sm md:text-base",
                      location.pathname === item.path && "bg-blue-700 text-white"
                    )}
                    asChild
                    onClick={() => isMobile && setIsCollapsed(true)}
                  >
                    <Link to={item.path}>
                      <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
                      {(!isCollapsed || isMobile) && <span className="truncate">{item.title}</span>}
                    </Link>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </>
  );
};

export default TeacherSidebar;

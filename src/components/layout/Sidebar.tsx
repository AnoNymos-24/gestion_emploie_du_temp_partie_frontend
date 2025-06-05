
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LayoutDashboard, BookOpen, Users, FileText, MessageSquare, Calendar, Share2, CalendarDays, Settings, CreditCard, GraduationCap, FolderOpen, UserCheck, Menu, ChevronDown, ChevronRight, ClipboardList } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { SidebarItem } from '@/types';

const sidebarItems: SidebarItem[] = [
  {
    title: 'Tableau de Bord',
    icon: LayoutDashboard,
    path: '/dashboard'
  },
  {
    title: 'Programmes Académiques',
    icon: BookOpen,
    path: '/academic-programs',
    submenu: [
      {
        title: 'Programmes',
        path: '/academic-programs'
      },
      {
        title: 'Ressources Pédagogiques',
        path: '/learning-resources'
      }
    ]
  },
  {
    title: 'Utilisateurs',
    icon: Users,
    path: '/users',
    submenu: [
      {
        title: 'Gestion des Utilisateurs',
        path: '/users'
      },
      {
        title: 'Revue des Candidatures',
        path: '/applications-review'
      }
    ]
  },
  {
    title: 'Articles',
    icon: FileText,
    path: '/articles'
  },
  {
    title: 'Messages',
    icon: MessageSquare,
    path: '/messages'
  },
  {
    title: 'Emplois du Temps',
    icon: Calendar,
    path: '/timetables'
  },
  {
    title: 'Réseaux Sociaux',
    icon: Share2,
    path: '/social-media'
  },
  {
    title: 'Événements',
    icon: CalendarDays,
    path: '/events'
  },
  {
    title: 'Contenu du Site',
    icon: Settings,
    path: '/website-content',
    submenu: [
      {
        title: 'Classes Filières',
        path: '/website-content/classes'
      },
      {
        title: 'Configuration',
        path: '/website-content'
      }
    ]
  },
  {
    title: 'Paiements',
    icon: CreditCard,
    path: '/payments'
  },
  {
    title: 'Notes',
    icon: GraduationCap,
    path: '/grades'
  },
  {
    title: 'Fichiers',
    icon: FolderOpen,
    path: '/files'
  },
  {
    title: 'Présence',
    icon: UserCheck,
    path: '/attendance'
  }
];

interface SidebarProps {
  isMobile: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, isCollapsed, setIsCollapsed }) => {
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
    <div className={cn(
      "fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-gray-900 to-gray-800 border-r shadow-lg transition-all duration-300",
      isCollapsed ? "w-[80px]" : "w-[280px]",
      isMobile && isCollapsed && "hidden"
    )}>
      <div className="flex h-16 items-center border-b border-gray-700 px-4">
        <Button
          variant="ghost"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mr-2 px-2 text-white hover:bg-gray-700"
        >
          <Menu className="h-5 w-5" />
        </Button>
        {!isCollapsed && (
          <div>
            <h1 className="text-lg font-bold text-white">TIME UNIVERSITY</h1>
            <p className="text-xs text-gray-300">Administration</p>
          </div>
        )}
      </div>

      {!isCollapsed && (
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user.name?.charAt(0) || 'A'}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-gray-300">Administrateur</p>
            </div>
          </div>
        </div>
      )}

      <ScrollArea className="flex-1">
        <div className="space-y-1 py-2 px-2">
          {sidebarItems.map((item) => (
            <div key={item.title}>
              {item.submenu ? (
                <>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start text-white hover:bg-gray-700 transition-colors",
                      location.pathname.startsWith(item.path) && "bg-gray-700"
                    )}
                    onClick={() => toggleSubmenu(item.title)}
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1 text-left">{item.title}</span>
                        {openSubmenus[item.title] ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </>
                    )}
                  </Button>
                  {!isCollapsed && openSubmenus[item.title] && (
                    <div className="pl-6 space-y-1 mt-1">
                      {item.submenu.map((subItem) => (
                        <Button
                          key={subItem.path}
                          variant="ghost"
                          className={cn(
                            "w-full justify-start text-gray-300 hover:bg-gray-700 hover:text-white",
                            location.pathname === subItem.path && "bg-gray-700 text-white"
                          )}
                          asChild
                        >
                          <Link to={subItem.path}>
                            {subItem.title}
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
                    "w-full justify-start text-white hover:bg-gray-700 transition-colors",
                    location.pathname === item.path && "bg-gray-700"
                  )}
                  asChild
                >
                  <Link to={item.path}>
                    <item.icon className={cn(
                      "h-5 w-5",
                      isCollapsed ? "" : "mr-3"
                    )} />
                    {!isCollapsed && <span>{item.title}</span>}
                  </Link>
                </Button>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default Sidebar;

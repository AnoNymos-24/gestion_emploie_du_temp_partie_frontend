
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
      "fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700 shadow-2xl transition-all duration-300",
      isCollapsed ? "w-[80px]" : "w-[280px]",
      isMobile && isCollapsed && "hidden"
    )}>
      <div className="flex h-16 items-center border-b border-slate-700 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <Button
          variant="ghost"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mr-2 px-2 text-white hover:bg-white/20 transition-colors"
        >
          <Menu className="h-5 w-5" />
        </Button>
        {!isCollapsed && (
          <div>
            <h1 className="text-lg font-bold text-white">TIME UNIVERSITY</h1>
            <p className="text-xs text-blue-100">Administration</p>
          </div>
        )}
      </div>

      {!isCollapsed && (
        <div className="p-4 border-b border-slate-700 bg-gradient-to-r from-slate-800 to-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-semibold text-sm">
                {user.name?.charAt(0) || 'A'}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-slate-300">Administrateur</p>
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
                      "w-full justify-start text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-200 rounded-lg",
                      location.pathname.startsWith(item.path) && "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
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
                            "w-full justify-start text-slate-400 hover:bg-slate-700/30 hover:text-white transition-all duration-200 rounded-md",
                            location.pathname === subItem.path && "bg-slate-700 text-white"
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
                    "w-full justify-start text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-200 rounded-lg",
                    location.pathname === item.path && "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  )}
                  asChild
                >
                  <Link to={item.path}>
                    <item.icon className="h-5 w-5 mr-3" />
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

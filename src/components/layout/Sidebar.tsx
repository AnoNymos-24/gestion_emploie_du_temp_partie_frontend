import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LayoutDashboard, BookOpen, Users, FileText, MessageSquare, Calendar, Share2, CalendarDays, Globe, CreditCard, GraduationCap, FolderOpen, UserCheck, Menu, ChevronDown, ChevronRight, ClipboardList, Settings } from 'lucide-react';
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
        title: 'Gestion des Matières',
        path: '/subjects-management'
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
    title: 'Classes Filières',
    icon: GraduationCap,
    path: '/classes-filieres'
  },
  {
    title: 'Contenu du Site',
    icon: Globe,
    path: '/website-content',
    submenu: [
      {
        title: 'Configuration Drive',
        path: '/website-content/static-content'
      },
      {
        title: 'Gestion Images',
        path: '/website-content/static-content'
      },
      {
        title: 'Gestion Textes',
        path: '/website-content/static-content'
      },
      {
        title: 'Gestion Liens',
        path: '/website-content/static-content'
      }
    ]
  },
    {
      title: 'Finance',
      icon: CreditCard,
      path: '/finance',
      submenu: [
        { title: 'Gestion de caisse', path: '/finance/treasury-management' },
        { title: 'Suivi & Communication', path: '/finance/tracking' },
        { title: 'Journal comptable', path: '/finance/accounting-journal' },
        { title: 'Paramétrage financier', path: '/finance/financial-settings' }
      ]
    },
  {
    title: 'Notes',
    icon: ClipboardList,
    path: '/grades',
    submenu: [
      {
        title: 'Gestion des notes',
        path: '/grades-management'
      },
      {
        title: 'Relevé de notes',
        path: '/grade-reports'
      }
    ]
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
  },
  {
    title: 'Paramètres',
    icon: Settings,
    path: '/settings',
    submenu: [
      {
        title: 'Manager compte',
        path: '/settings/account/manage'
      },
      {
        title: 'Administration des comptes',
        path: '/settings/account/administration'
      },
      {
        title: 'Liste des comptes',
        path: '/settings/account/list'
      },
      {
        title: 'Établissement',
        path: '/settings/establishment'
      }
    ]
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
      "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r shadow-sm transition-all duration-300",
      isCollapsed ? "w-[80px]" : "w-[250px]",
      isMobile && isCollapsed && "hidden"
    )}>
      <div className="flex h-16 items-center border-b px-4 bg-gray-800">
        <Button
          variant="ghost"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mr-2 px-2 text-gray-300"
        >
          <Menu className="h-5 w-5" />
        </Button>
        {!isCollapsed && (
          <h1 className="text-xl font-semibold text-gray-100">TIME UNIVERSITY</h1>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-1 py-2 bg-gray-800 px-[3px]">
          {sidebarItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.title}>
                {item.submenu ? (
                  <>
                    <Button
                      variant="ghost"
                      className={cn(
                        "w-full justify-start",
                        location.pathname.startsWith(item.path) ? "text-black" : "text-gray-300"
                      )}
                      onClick={() => toggleSubmenu(item.title)}
                    >
                       <IconComponent className="h-5 w-5 mr-3 text-gray-300" />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-left">{item.title}</span>
                          {openSubmenus[item.title] ? (
                            <ChevronDown className={cn(
                              "h-4 w-4",
                              location.pathname.startsWith(item.path) ? "text-black" : "text-gray-300"
                            )} />
                          ) : (
                            <ChevronRight className={cn(
                              "h-4 w-4",
                              location.pathname.startsWith(item.path) ? "text-black" : "text-gray-300"
                            )} />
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
                              "w-full justify-start",
                              location.pathname === subItem.path ? "text-black" : "text-gray-300"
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
                      "w-full justify-start",
                      location.pathname === item.path ? "text-black" : "text-gray-300"
                    )}
                    asChild
                  >
                      <Link to={item.path}>
                         <IconComponent className="h-5 w-5 mr-3 text-gray-300" />
                        {!isCollapsed && <span>{item.title}</span>}
                      </Link>
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

export default Sidebar;
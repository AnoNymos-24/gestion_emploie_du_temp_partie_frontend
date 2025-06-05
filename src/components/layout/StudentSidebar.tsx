
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  Bell, 
  GraduationCap, 
  CreditCard, 
  User,
  Menu,
  X
} from 'lucide-react';

interface StudentSidebarProps {
  isMobile: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const studentSidebarItems = [
  {
    title: 'Accueil',
    icon: LayoutDashboard,
    path: '/student/dashboard',
    notification: 0
  },
  {
    title: 'Mon Profil',
    icon: User,
    path: '/student/profile',
    notification: 0
  },
  {
    title: 'Emploi du Temps',
    icon: Calendar,
    path: '/student/timetable',
    notification: 0
  },
  {
    title: 'Notifications',
    icon: Bell,
    path: '/student/notifications',
    notification: 3
  },
  {
    title: 'Notes',
    icon: GraduationCap,
    path: '/student/grades',
    notification: 1
  },
  {
    title: 'Paiements',
    icon: CreditCard,
    path: '/student/payments',
    notification: 1
  },
  {
    title: 'Ressources',
    icon: BookOpen,
    path: '/student/resources',
    notification: 2
  }
];

const StudentSidebar: React.FC<StudentSidebarProps> = ({
  isMobile,
  isCollapsed,
  setIsCollapsed
}) => {
  const location = useLocation();
  
  const student = {
    name: 'Moussa Keïta',
    matricule: 'ETUD2023001',
    classe: 'Licence 2 - Informatique',
    avatar: '/student-avatar.jpg'
  };

  return (
    <>
      {/* Overlay pour mobile */}
      {isMobile && !isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsCollapsed(true)}
        />
      )}
      
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-blue-600 to-blue-700 border-r shadow-lg transition-all duration-300", 
        isMobile ? "w-80" : (isCollapsed ? "w-16" : "w-72"),
        isMobile && isCollapsed && "-translate-x-full"
      )}>
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-blue-500">
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-bold text-white">TIME UNIV</h1>
              <p className="text-xs text-blue-100">Portail Étudiant</p>
            </div>
          )}
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="text-white hover:bg-blue-500"
          >
            {isMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        
        {/* Profil étudiant */}
        {!isCollapsed && (
          <div className="p-4 border-b border-blue-500 bg-blue-500/20">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12 border-2 border-blue-300">
                <AvatarImage src={student.avatar} alt={student.name} />
                <AvatarFallback className="bg-blue-300 text-blue-800 font-semibold">MK</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-sm font-semibold text-white">{student.name}</h2>
                <p className="text-xs text-blue-100">{student.classe}</p>
                <p className="text-xs text-blue-200 font-mono">{student.matricule}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Navigation */}
        <ScrollArea className="flex-1">
          <div className="space-y-1 p-2">
            {studentSidebarItems.map(item => (
              <Button
                key={item.title}
                variant="ghost"
                className={cn(
                  "w-full justify-start h-12 relative group", 
                  location.pathname === item.path 
                    ? "bg-blue-500 text-white shadow-md" 
                    : "text-blue-100 hover:bg-blue-500/30 hover:text-white"
                )}
                asChild
                onClick={() => isMobile && setIsCollapsed(true)}
              >
                <Link to={item.path}>
                  <div className="flex items-center w-full">
                    <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                    {!isCollapsed && (
                      <>
                        <span className="text-sm flex-1 text-left">{item.title}</span>
                        {item.notification > 0 && (
                          <Badge 
                            variant="destructive" 
                            className="ml-2 bg-red-500 hover:bg-red-600 text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center"
                          >
                            {item.notification}
                          </Badge>
                        )}
                      </>
                    )}
                  </div>
                  {isCollapsed && item.notification > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 bg-red-500 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs"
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
        {!isCollapsed && (
          <div className="p-4 border-t border-blue-500">
            <div className="text-center">
              <p className="text-xs text-blue-200">Année académique</p>
              <p className="text-sm font-semibold text-white">2023-2024</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default StudentSidebar;


import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
    path: '/student/dashboard'
  },
  {
    title: 'Mon Profil',
    icon: User,
    path: '/student/profile'
  },
  {
    title: 'Emploi du Temps',
    icon: Calendar,
    path: '/student/timetable'
  },
  {
    title: 'Notifications',
    icon: Bell,
    path: '/student/notifications'
  },
  {
    title: 'Notes',
    icon: GraduationCap,
    path: '/student/grades'
  },
  {
    title: 'Paiements',
    icon: CreditCard,
    path: '/student/payments'
  },
  {
    title: 'Ressources',
    icon: BookOpen,
    path: '/student/resources'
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
    classe: 'Licence 2',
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
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r shadow-lg transition-all duration-300", 
        isMobile ? "w-72" : (isCollapsed ? "w-16" : "w-64"),
        isMobile && isCollapsed && "-translate-x-full"
      )}>
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b bg-blue-600">
          {!isCollapsed && (
            <h1 className="text-lg font-semibold text-white">TIME UNIV</h1>
          )}
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="text-white"
          >
            {isMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        
        {/* Profil étudiant */}
        {!isCollapsed && (
          <div className="p-4 border-b bg-blue-50">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={student.avatar} alt={student.name} />
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-sm font-semibold">{student.name}</h2>
                <p className="text-xs text-muted-foreground">{student.classe}</p>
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
                  "w-full justify-start h-11", 
                  location.pathname === item.path 
                    ? "bg-blue-100 text-blue-700" 
                    : "text-gray-600 hover:bg-blue-50"
                )}
                asChild
                onClick={() => isMobile && setIsCollapsed(true)}
              >
                <Link to={item.path}>
                  <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                  {!isCollapsed && <span className="text-sm">{item.title}</span>}
                </Link>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>
    </>
  );
};

export default StudentSidebar;
